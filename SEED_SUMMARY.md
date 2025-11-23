# Seed Data Quick Reference

## Run Seed Script
```bash
npm run db:seed
```

⚠️ **Clears all existing data before seeding!**

## Test Credentials

### Admin
- **Email**: admin@frmx.com
- **Password**: Admin@123

### Farmers (all password: Farmer@123)
| Email | Farm Name | Location | Rating |
|-------|-----------|----------|--------|
| john@organicfarm.com | John's Organic Farm | Pune | 4.8 ⭐ |
| maria@greenvalley.com | Green Valley Farm | Nashik | 4.9 ⭐ |
| raj@sunriseagri.com | Sunrise Agriculture | Ahmednagar | 4.7 ⭐ |

### Buyers (all password: Buyer@123)
| Email | Name | Type |
|-------|------|------|
| alice@gmail.com | Alice Johnson | Retail |
| bob@gmail.com | Bob Williams | Retail |
| wholesome@restaurant.com | Wholesome Restaurant | Bulk |
| fresh@grocery.com | Fresh Grocery Store | Bulk |
| healthy@brand.com | Healthy Foods Brand | Brand |

## Sample Data

### Products (20 total)
- **Vegetables**: Tomatoes (₹45), Spinach (₹35), Carrots (₹40), Cauliflower (₹50), Potatoes (₹20), Onions (₹22), Cucumbers (₹25), Bell Peppers (₹60), and more
- **Fruits**: Strawberries (₹95), Blueberries (₹100), Mangoes (₹85), Apples (₹75), Bananas (₹35)

### Orders (10 total)
- **Statuses**: 3 Delivered, 2 Shipped, 2 Processing, 1 Confirmed, 1 Pending, 1 Cancelled
- **Value Range**: ₹187 - ₹6,080
- **Order Types**: Retail, Bulk, and Brand orders

### Reviews (15 total)
- **Average Rating**: 4.7 stars
- **All verified purchases**
- **Top reviewed**: Strawberries, Tomatoes, Mangoes

### Batches (5 total)
- Bulk produce batches for wholesale
- Quality scores: 4.7 - 4.9
- Mix of available and committed statuses

## What Gets Seeded

✅ 1 Admin user
✅ 3 Verified farmers
✅ 5 Buyers (2 retail, 3 bulk/brand)
✅ 20 Products
✅ 10 Orders
✅ 15 Reviews
✅ 5 Batches

## Full Documentation

See [db/SEED_DATA.md](db/SEED_DATA.md) for complete details.
