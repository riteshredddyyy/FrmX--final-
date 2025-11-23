# Database Setup Guide - FrmX Marketplace

## Quick Start

### 1. Configure Environment
Create a `.env` file in the project root:
```bash
cp .env.example .env
```

Edit `.env` and set your database URL:
```env
DATABASE_URL=postgresql://user:password@localhost:5432/frmx_marketplace
```

For Neon PostgreSQL (recommended):
```env
DATABASE_URL=postgresql://username:password@ep-xxx-xxx.region.aws.neon.tech/frmx_marketplace?sslmode=require
```

### 2. Generate Migration Files
```bash
npm run db:generate
```

This creates SQL migration files in `drizzle/` directory based on your schema.

### 3. Apply Migrations
```bash
npm run db:migrate
```

This executes the migrations and creates all tables in your database.

### 4. Seed Test Data (Optional)
```bash
npm run db:seed
```

This populates your database with realistic test data including users, products, orders, and reviews.

⚠️ **Warning**: This will clear all existing data before seeding.

### 5. Verify Setup
```bash
npm run db:studio
```

This opens Drizzle Studio in your browser to view and manage your database.

## Database Schema Overview

### Core Tables (11 Total)

1. **users** - User authentication and profiles
2. **farmers** - Farmer-specific data and verification
3. **produce** - Agricultural products catalog
4. **orders** - Customer orders
5. **order_items** - Order line items
6. **cart** - Shopping cart items
7. **reviews** - Product reviews and ratings
8. **batches** - Bulk produce batches
9. **payments** - Payment transactions
10. **notifications** - User notifications
11. **price_history** - Historical pricing data

## Available NPM Scripts

| Command | Description |
|---------|-------------|
| `npm run db:generate` | Generate migration files from schema |
| `npm run db:migrate` | Apply migrations to database |
| `npm run db:push` | Push schema changes directly (dev only) |
| `npm run db:studio` | Open Drizzle Studio GUI |
| `npm run db:seed` | Populate database with test data (⚠️ clears existing data) |
| `npm run db:drop` | Drop migration files |

## Development Workflow

### Option A: Using Migrations (Recommended for Production)
```bash
# 1. Make changes to db/schema.ts
# 2. Generate migration
npm run db:generate

# 3. Review migration in drizzle/ folder
# 4. Apply migration
npm run db:migrate
```

### Option B: Push Schema (Development Only)
```bash
# Directly sync schema without migration files
npm run db:push
```

## Usage in Code

### Import Database
```typescript
import { db, users, produce, orders } from '@/db';
```

### Query Examples
```typescript
// Get all users
const allUsers = await db.select().from(users);

// Get user by email
import { eq } from 'drizzle-orm';
const user = await db.select()
  .from(users)
  .where(eq(users.email, 'test@example.com'));

// Get user with their orders (using relations)
const userWithOrders = await db.query.users.findFirst({
  where: eq(users.id, 1),
  with: {
    orders: true,
    cart: true,
  },
});

// Get produce with farmer details
const produceWithFarmer = await db.query.produce.findMany({
  with: {
    farmer: {
      with: {
        user: true,
      },
    },
  },
});
```

### Insert Examples
```typescript
// Insert a new user
const [newUser] = await db.insert(users).values({
  email: 'farmer@example.com',
  password: hashedPassword,
  fullName: 'John Farmer',
  role: 'farmer',
  phone: '+91-9876543210',
}).returning();

// Insert produce
await db.insert(produce).values({
  farmerId: 1,
  name: 'Organic Tomatoes',
  category: 'Vegetables',
  currentPrice: '50.00',
  quantityKg: '100.00',
  isOrganic: true,
  status: 'available',
});
```

### Update Examples
```typescript
// Update user
await db.update(users)
  .set({ isVerified: true })
  .where(eq(users.id, 1));

// Update order status
await db.update(orders)
  .set({ status: 'delivered' })
  .where(eq(orders.orderNumber, 'ORD-123456'));
```

### Delete Examples
```typescript
// Delete cart item (will cascade)
await db.delete(cart)
  .where(eq(cart.id, 1));
```

## Schema Features

### ✅ Type Safety
All tables export TypeScript types:
```typescript
import type { User, NewUser, Produce, Order } from '@/db';
```

### ✅ Relations
Full relational queries with type inference:
```typescript
const result = await db.query.orders.findFirst({
  with: {
    user: true,
    orderItems: {
      with: {
        produce: true,
        farmer: true,
      },
    },
    payments: true,
  },
});
```

### ✅ Indexes
Optimized indexes on:
- Unique constraints (email, orderNumber)
- Foreign keys
- Frequently queried fields (status, category, dates)
- Composite indexes (userId+produceId in cart)

### ✅ Cascade Deletes
Automatic cleanup:
- Delete user → deletes their orders, cart, reviews, etc.
- Delete farmer → deletes their produce, batches
- Delete order → deletes order items, payments

### ✅ JSONB Fields
Flexible data storage:
- certifications: `string[]`
- images: `string[]`
- deliveryAddress: structured object
- bankDetails: secure account info
- metadata: flexible payment data

### ✅ Enums
Type-safe status values:
- User roles: buyer, farmer, admin
- Buyer types: retail, bulk, brand
- Order status: pending, confirmed, processing, shipped, delivered, cancelled
- Payment status: pending, completed, failed, refunded

## Troubleshooting

### Migration Fails
```bash
# Reset database (WARNING: deletes all data)
npm run db:drop
npm run db:generate
npm run db:migrate
```

### Schema Changes Not Applied
```bash
# For development, use push to sync immediately
npm run db:push
```

### Database Connection Issues
1. Verify DATABASE_URL in `.env`
2. Ensure database exists
3. Check network connectivity
4. For Neon, verify SSL mode is enabled

## Production Deployment

1. **Environment Variables**: Set `DATABASE_URL` in production
2. **Run Migrations**: `npm run db:migrate` in deployment script
3. **Never use `db:push`** in production - always use migrations
4. **Backup**: Regular database backups before migrations

## Test Data / Seeding

### Quick Seed
Populate your database with realistic test data:

```bash
npm run db:seed
```

**What gets seeded:**
- 1 Admin user
- 3 Verified farmers with complete profiles
- 5 Buyers (2 retail, 3 bulk/brand)
- 20 Products (mix of organic vegetables and fruits)
- 10 Orders (various statuses)
- 15 Product reviews (4-5 stars)
- 5 Batches (for bulk orders)

**Test Credentials:**
- Admin: `admin@frmx.com` / `Admin@123`
- Farmers: `{name}@{farm}.com` / `Farmer@123`
  - john@organicfarm.com
  - maria@greenvalley.com
  - raj@sunriseagri.com
- Buyers: `{name}@{domain}.com` / `Buyer@123`
  - alice@gmail.com (retail)
  - bob@gmail.com (retail)
  - wholesome@restaurant.com (bulk)
  - fresh@grocery.com (bulk)
  - healthy@brand.com (brand)

For detailed seed data documentation, see [db/SEED_DATA.md](db/SEED_DATA.md).

⚠️ **Warning**: Seeding will delete all existing data in the database!

## Next Steps

1. Set up your database URL in `.env`
2. Run migrations: `npm run db:migrate`
3. Seed test data: `npm run db:seed`
4. Start building your API endpoints using the schema

For detailed schema documentation, see [db/README.md](db/README.md).
