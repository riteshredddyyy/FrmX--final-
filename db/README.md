# Database Schema Documentation

This directory contains the complete PostgreSQL database schema for the FrmX farm-to-consumer marketplace using Drizzle ORM.

## Database Tables

### 1. Users (`users`)
Core user authentication and profile information.
- **Fields**: id, email, password, role, buyerType, fullName, phone, isVerified, createdAt, updatedAt
- **Indexes**: email (unique), role
- **Enums**:
  - role: `buyer`, `farmer`, `admin`
  - buyerType: `retail`, `bulk`, `brand`

### 2. Farmers (`farmers`)
Farmer-specific profile and verification data.
- **Fields**: id, userId (FK), farmName, location, rating, certifications (JSONB), verificationStatus, bankDetails (JSONB), createdAt
- **Indexes**: userId (unique), verificationStatus
- **Relations**: One-to-one with users, one-to-many with produce and batches

### 3. Produce (`produce`)
Agricultural products listed by farmers.
- **Fields**: id, farmerId (FK), name, description, category, currentPrice, quantityKg, images (JSONB), certifications (JSONB), harvestDate, isOrganic, status, createdAt, updatedAt
- **Indexes**: farmerId, category, status, isOrganic
- **Relations**: Many-to-one with farmers, one-to-many with orderItems, cart, reviews, priceHistory

### 4. Orders (`orders`)
Customer orders with payment and delivery information.
- **Fields**: id, orderNumber, userId (FK), status, subtotal, deliveryFee, platformFee, total, paymentMethod, paymentStatus, deliveryAddress (JSONB), estimatedDelivery, createdAt, updatedAt
- **Indexes**: orderNumber (unique), userId, status, paymentStatus, createdAt
- **Relations**: Many-to-one with users, one-to-many with orderItems and payments

### 5. Order Items (`order_items`)
Individual items within an order.
- **Fields**: id, orderId (FK CASCADE), produceId (FK), farmerId (FK), productName, quantityKg, pricePerKg, subtotal, status, createdAt
- **Indexes**: orderId, produceId, farmerId
- **Relations**: Many-to-one with orders, produce, and farmers

### 6. Cart (`cart`)
User shopping cart items.
- **Fields**: id, userId (FK CASCADE), produceId (FK CASCADE), quantityKg, createdAt, updatedAt
- **Indexes**: userId+produceId (unique composite), userId
- **Relations**: Many-to-one with users and produce

### 7. Reviews (`reviews`)
Product reviews and ratings from verified purchases.
- **Fields**: id, userId (FK CASCADE), produceId (FK CASCADE), orderId (FK SET NULL), rating (1-5), comment, images (JSONB), isVerified, helpfulCount, createdAt, updatedAt
- **Indexes**: produceId, userId, rating, isVerified
- **Relations**: Many-to-one with users, produce, and orders

### 8. Batches (`batches`)
Bulk produce batches for wholesale/brand buyers.
- **Fields**: id, farmerId (FK CASCADE), produceName, quantityKg, quantityCommitted, harvestDate, qualityScore, qualityCheckStatus, status, createdAt
- **Indexes**: farmerId, status, harvestDate
- **Relations**: Many-to-one with farmers

### 9. Payments (`payments`)
Payment transactions linked to orders.
- **Fields**: id, orderId (FK CASCADE), userId (FK CASCADE), amount, razorpayOrderId, razorpayPaymentId, status, metadata (JSONB), createdAt
- **Indexes**: orderId, userId, razorpayOrderId, status
- **Relations**: Many-to-one with orders and users

### 10. Notifications (`notifications`)
User notifications for various events.
- **Fields**: id, userId (FK CASCADE), type, title, message, isRead, link, createdAt
- **Indexes**: userId, isRead, createdAt
- **Relations**: Many-to-one with users
- **Types**: `order`, `payment`, `delivery`, `review`, `system`, `promotion`

### 11. Price History (`price_history`)
Historical pricing data for market analysis.
- **Fields**: id, produceId (FK CASCADE), price, recordedAt
- **Indexes**: produceId+recordedAt (composite), produceId
- **Relations**: Many-to-one with produce

## Setup Instructions

### 1. Environment Setup
Copy `.env.example` to `.env` and configure your database URL:
```bash
DATABASE_URL=postgresql://user:password@localhost:5432/frmx_marketplace
```

### 2. Generate Migrations
```bash
npm run db:generate
```
This creates migration files in the `drizzle/` directory.

### 3. Run Migrations
```bash
npm run db:migrate
```
This applies all pending migrations to your database.

### 4. Push Schema (Development)
For rapid development without migration files:
```bash
npm run db:push
```

### 5. Database Studio (Optional)
View and manage your database via Drizzle Studio:
```bash
npm run db:studio
```

## Available Scripts

- `npm run db:generate` - Generate migration files from schema
- `npm run db:migrate` - Apply migrations to database
- `npm run db:push` - Push schema changes directly (dev only)
- `npm run db:studio` - Open Drizzle Studio GUI
- `npm run db:drop` - Drop migration files

## Key Features

### JSONB Fields
- **certifications**: Array of certification names/types
- **images**: Array of image URLs
- **bankDetails**: Object with account information
- **deliveryAddress**: Structured address object
- **metadata**: Flexible payment metadata

### Cascade Deletes
- Deleting a user cascades to: farmers, orders, cart, reviews, payments, notifications
- Deleting a farmer cascades to: produce, batches, order_items
- Deleting produce cascades to: cart items, reviews, price history
- Deleting an order cascades to: order_items, payments

### Indexes for Performance
- Unique indexes on: email, userId (farmers), orderNumber, userId+produceId (cart)
- Performance indexes on frequently queried fields: status, category, dates
- Composite indexes for efficient price history queries

## Type Safety

All tables export TypeScript types for type-safe database operations:
```typescript
import { User, NewUser, Produce, NewProduce, Order, NewOrder } from '@/db';
```

## Relations

The schema includes full Drizzle relations for easy querying:
```typescript
// Query user with their orders
const userWithOrders = await db.query.users.findFirst({
  where: eq(users.id, userId),
  with: {
    orders: true,
  },
});
```

## Notes

- Uses Neon serverless PostgreSQL driver for optimal performance
- All timestamps use PostgreSQL `timestamp` type with `defaultNow()`
- Decimal fields use appropriate precision for monetary values
- Enums provide type safety and database constraints
