# Seed Data Documentation

This document describes the test data seeded into the FrmX marketplace database.

## Running the Seed Script

```bash
# Make sure DATABASE_URL is set in .env
npm run db:seed
```

⚠️ **Warning**: This script will clear all existing data in the database before seeding.

## Seeded Data Overview

### 👥 Users (8 total)

#### 1. Admin User
- **Email**: admin@frmx.com
- **Password**: Admin@123
- **Role**: Admin
- **Status**: Verified

#### 2. Farmers (3 users)
All farmer accounts are verified and have complete profiles.

| Email | Name | Farm Name | Password | Location |
|-------|------|-----------|----------|----------|
| john@organicfarm.com | John Smith | John's Organic Farm | Farmer@123 | Pune, Maharashtra |
| maria@greenvalley.com | Maria Garcia | Green Valley Farm | Farmer@123 | Nashik, Maharashtra |
| raj@sunriseagri.com | Raj Patel | Sunrise Agriculture | Farmer@123 | Ahmednagar, Maharashtra |

**Farmer Details**:
- **John's Organic Farm**: Rating 4.8, Certifications: Organic India, FSSAI, ISO 22000
- **Green Valley Farm**: Rating 4.9, Certifications: Organic India, NPOP, Fair Trade
- **Sunrise Agriculture**: Rating 4.7, Certifications: FSSAI, GAP Certification

#### 3. Buyers (5 users)

| Email | Name | Type | Password |
|-------|------|------|----------|
| alice@gmail.com | Alice Johnson | Retail | Buyer@123 |
| bob@gmail.com | Bob Williams | Retail | Buyer@123 |
| wholesome@restaurant.com | Wholesome Restaurant | Bulk | Buyer@123 |
| fresh@grocery.com | Fresh Grocery Store | Bulk | Buyer@123 |
| healthy@brand.com | Healthy Foods Brand | Brand | Buyer@123 |

### 🥬 Products (20 items)

#### From John's Organic Farm (7 products)
1. **Organic Tomatoes** - ₹45/kg, 150kg available, Organic
2. **Organic Spinach** - ₹35/kg, 80kg available, Organic
3. **Organic Carrots** - ₹40/kg, 120kg available, Organic
4. **Organic Cauliflower** - ₹50/kg, 90kg available, Organic
5. **Organic Beetroot** - ₹38/kg, 65kg available, Organic
6. **Organic Zucchini** - ₹52/kg, 55kg available, Organic

#### From Green Valley Farm (7 products)
1. **Fresh Strawberries** - ₹95/kg, 50kg available, Organic
2. **Organic Lettuce** - ₹30/kg, 60kg available, Organic
3. **Organic Broccoli** - ₹55/kg, 70kg available, Organic
4. **Fresh Blueberries** - ₹100/kg, 30kg available, Organic
5. **Organic Kale** - ₹48/kg, 45kg available, Organic
6. **Fresh Apples** - ₹75/kg, 90kg available, Organic

#### From Sunrise Agriculture (9 products)
1. **Fresh Green Beans** - ₹42/kg, 100kg available
2. **Fresh Bell Peppers** - ₹60/kg, 85kg available
3. **Fresh Cucumbers** - ₹25/kg, 120kg available
4. **Fresh Mangoes** - ₹85/kg, 75kg available
5. **Fresh Potatoes** - ₹20/kg, 200kg available
6. **Fresh Onions** - ₹22/kg, 180kg available
7. **Fresh Bananas** - ₹35/kg, 150kg available
8. **Fresh Pumpkin** - ₹28/kg, 110kg available

### 📦 Orders (10 orders)

| Order # | User | Status | Total | Items | Payment |
|---------|------|--------|-------|-------|---------|
| ORD-2025001 | Alice Johnson | Delivered | ₹229.00 | 3 | Completed (Razorpay) |
| ORD-2025002 | Bob Williams | Shipped | ₹370.75 | 2 | Completed (Razorpay) |
| ORD-2025003 | Wholesome Restaurant | Processing | ₹2,725.00 | 3 | Completed (Razorpay) |
| ORD-2025004 | Fresh Grocery Store | Confirmed | ₹1,970.00 | 2 | Completed (Razorpay) |
| ORD-2025005 | Healthy Foods Brand | Pending | ₹4,560.00 | 2 | Pending (Razorpay) |
| ORD-2025006 | Alice Johnson | Delivered | ₹187.00 | 2 | Completed (COD) |
| ORD-2025007 | Bob Williams | Cancelled | ₹276.25 | 1 | Refunded (Razorpay) |
| ORD-2025008 | Wholesome Restaurant | Delivered | ₹2,127.50 | 3 | Completed (Razorpay) |
| ORD-2025009 | Fresh Grocery Store | Shipped | ₹3,480.00 | 3 | Completed (Razorpay) |
| ORD-2025010 | Healthy Foods Brand | Processing | ₹6,080.00 | 3 | Completed (Razorpay) |

**Order Status Distribution**:
- Delivered: 3 orders
- Shipped: 2 orders
- Processing: 2 orders
- Confirmed: 1 order
- Pending: 1 order
- Cancelled: 1 order

**Order Types**:
- Retail orders (Alice, Bob): Small quantities (1-5kg)
- Bulk orders (Restaurant, Grocery): Medium quantities (10-50kg)
- Brand orders (Healthy Foods): Large quantities (50-100kg+)

### ⭐ Reviews (15 reviews)

All reviews are from verified purchases with ratings between 4-5 stars:

**Sample Reviews**:
- "Absolutely fresh and delicious tomatoes! Will definitely order again." - Alice (5 stars)
- "These strawberries are amazing! So sweet and juicy." - Bob (5 stars, with photo)
- "Excellent quality potatoes for our restaurant." - Wholesome Restaurant (5 stars)
- "Best Alphonso mangoes! Our customers are very happy." - Fresh Grocery (5 stars, with photo)

**Review Stats**:
- Average Rating: ~4.7 stars
- Total Helpful Votes: 186
- Reviews with Photos: 3
- All reviews are from verified purchases

### 📊 Batches (5 batches)

Bulk produce batches for wholesale buyers:

| Farm | Product | Quantity | Committed | Status | Quality |
|------|---------|----------|-----------|--------|---------|
| John's Organic Farm | Organic Tomatoes - Summer Harvest | 500kg | 250kg | Available | Passed (4.8) |
| John's Organic Farm | Organic Carrots - Batch A | 300kg | 0kg | Available | Pending |
| Green Valley Farm | Fresh Strawberries - Premium | 150kg | 120kg | Committed | Passed (4.9) |
| Green Valley Farm | Organic Lettuce - Winter Batch | 200kg | 80kg | Available | Passed (4.7) |
| Sunrise Agriculture | Fresh Mangoes - Alphonso Special | 400kg | 400kg | Committed | Passed (4.9) |

## Data Characteristics

### Realistic Pricing
- Vegetables: ₹20-60/kg
- Fruits: ₹35-100/kg
- Organic products: 10-30% premium over regular

### Quantity Distribution
- Small items (Strawberries, Blueberries): 30-50kg
- Medium items (Carrots, Tomatoes): 80-150kg
- Bulk items (Potatoes, Onions): 180-200kg

### Geographic Distribution
All farmers are located in Maharashtra:
- Pune (1 farmer)
- Nashik (1 farmer)
- Ahmednagar (1 farmer)

### Certifications
- Organic certifications: Organic India, NPOP
- Safety certifications: FSSAI, ISO 22000
- Quality certifications: GAP Certification, Fair Trade

## Use Cases

### Testing Scenarios

1. **User Authentication**
   - Test login with different user roles
   - Test verified vs unverified accounts

2. **Product Browsing**
   - Filter by organic/non-organic
   - Filter by category (vegetables/fruits)
   - Sort by price
   - Search products

3. **Order Management**
   - View orders in different statuses
   - Track order history
   - Test order status updates

4. **Reviews System**
   - Display verified purchase reviews
   - Show helpful count
   - Filter by rating

5. **Bulk Orders**
   - Test batch ordering
   - View committed vs available quantities
   - Quality check workflows

6. **Farmer Dashboard**
   - View own products
   - Manage inventory
   - Track orders
   - View batches

7. **Admin Functions**
   - User verification
   - Order management
   - System monitoring

## Password Policy

All passwords use bcrypt hashing with 10 rounds:
- Admin: `Admin@123`
- Farmers: `Farmer@123`
- Buyers: `Buyer@123`

## Notes

- All timestamps are set to realistic dates in November 2025
- Order numbers follow pattern: ORD-202500X
- All phone numbers use Indian format (+91-XXXXXXXXXX)
- Bank details are sample data (not real)
- Image paths are placeholders (actual images need to be added)

## Resetting Data

To reset and re-seed the database:

```bash
# Option 1: Re-run seed (clears and seeds)
npm run db:seed

# Option 2: Manual reset
npm run db:drop
npm run db:generate
npm run db:migrate
npm run db:seed
```

## Production Warning

⚠️ **NEVER run this seed script in production!**

This script is for development and testing only. It will delete all existing data.
