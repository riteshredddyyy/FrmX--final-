import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import * as dotenv from 'dotenv';
import * as bcrypt from 'bcryptjs';
import {
  users,
  farmers,
  produce,
  orders,
  orderItems,
  reviews,
  batches,
  cart,
  notifications,
  priceHistory,
} from './schema';

dotenv.config();

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL environment variable is not set');
}

const sql = neon(process.env.DATABASE_URL);
const db = drizzle(sql);

async function clearDatabase() {
  console.log('🗑️  Clearing existing data...');

  // Clear in reverse order of dependencies
  await db.delete(priceHistory);
  await db.delete(notifications);
  await db.delete(reviews);
  await db.delete(orderItems);
  await db.delete(orders);
  await db.delete(cart);
  await db.delete(batches);
  await db.delete(produce);
  await db.delete(farmers);
  await db.delete(users);

  console.log('✅ Database cleared');
}

async function seedUsers() {
  console.log('👥 Seeding users...');

  const hashedPassword = await bcrypt.hash('Admin@123', 10);
  const buyerPassword = await bcrypt.hash('Buyer@123', 10);
  const farmerPassword = await bcrypt.hash('Farmer@123', 10);

  // 1. Admin user
  const adminUser = await db.insert(users).values({
    email: 'admin@frmx.com',
    password: hashedPassword,
    fullName: 'Admin User',
    role: 'admin',
    phone: '+91-9876543210',
    isVerified: true,
  }).returning();

  // 2. Farmer users
  const farmerUsers = await db.insert(users).values([
    {
      email: 'john@organicfarm.com',
      password: farmerPassword,
      fullName: 'John Smith',
      role: 'farmer',
      phone: '+91-9876543211',
      isVerified: true,
    },
    {
      email: 'maria@greenvalley.com',
      password: farmerPassword,
      fullName: 'Maria Garcia',
      role: 'farmer',
      phone: '+91-9876543212',
      isVerified: true,
    },
    {
      email: 'raj@sunriseagri.com',
      password: farmerPassword,
      fullName: 'Raj Patel',
      role: 'farmer',
      phone: '+91-9876543213',
      isVerified: true,
    },
  ]).returning();

  // 3. Buyer users (2 retail, 3 bulk)
  const buyerUsers = await db.insert(users).values([
    {
      email: 'alice@gmail.com',
      password: buyerPassword,
      fullName: 'Alice Johnson',
      role: 'buyer',
      buyerType: 'retail',
      phone: '+91-9876543214',
      isVerified: true,
    },
    {
      email: 'bob@gmail.com',
      password: buyerPassword,
      fullName: 'Bob Williams',
      role: 'buyer',
      buyerType: 'retail',
      phone: '+91-9876543215',
      isVerified: true,
    },
    {
      email: 'wholesome@restaurant.com',
      password: buyerPassword,
      fullName: 'Wholesome Restaurant',
      role: 'buyer',
      buyerType: 'bulk',
      phone: '+91-9876543216',
      isVerified: true,
    },
    {
      email: 'fresh@grocery.com',
      password: buyerPassword,
      fullName: 'Fresh Grocery Store',
      role: 'buyer',
      buyerType: 'bulk',
      phone: '+91-9876543217',
      isVerified: true,
    },
    {
      email: 'healthy@brand.com',
      password: buyerPassword,
      fullName: 'Healthy Foods Brand',
      role: 'buyer',
      buyerType: 'brand',
      phone: '+91-9876543218',
      isVerified: true,
    },
  ]).returning();

  console.log(`✅ Created ${1 + farmerUsers.length + buyerUsers.length} users`);
  return { adminUser, farmerUsers, buyerUsers };
}

async function seedFarmers(farmerUsers: any[]) {
  console.log('🌾 Seeding farmers...');

  const farmerProfiles = await db.insert(farmers).values([
    {
      userId: farmerUsers[0].id,
      farmName: "John's Organic Farm",
      location: 'Pune, Maharashtra',
      rating: '4.8',
      certifications: ['Organic India', 'FSSAI', 'ISO 22000'],
      verificationStatus: 'verified',
      bankDetails: {
        accountNumber: '1234567890',
        ifscCode: 'SBIN0001234',
        accountHolderName: 'John Smith',
        bankName: 'State Bank of India',
      },
    },
    {
      userId: farmerUsers[1].id,
      farmName: 'Green Valley Farm',
      location: 'Nashik, Maharashtra',
      rating: '4.9',
      certifications: ['Organic India', 'NPOP', 'Fair Trade'],
      verificationStatus: 'verified',
      bankDetails: {
        accountNumber: '0987654321',
        ifscCode: 'HDFC0002345',
        accountHolderName: 'Maria Garcia',
        bankName: 'HDFC Bank',
      },
    },
    {
      userId: farmerUsers[2].id,
      farmName: 'Sunrise Agriculture',
      location: 'Ahmednagar, Maharashtra',
      rating: '4.7',
      certifications: ['FSSAI', 'GAP Certification'],
      verificationStatus: 'verified',
      bankDetails: {
        accountNumber: '5678901234',
        ifscCode: 'ICIC0003456',
        accountHolderName: 'Raj Patel',
        bankName: 'ICICI Bank',
      },
    },
  ]).returning();

  console.log(`✅ Created ${farmerProfiles.length} farmer profiles`);
  return farmerProfiles;
}

async function seedProduce(farmerProfiles: any[]) {
  console.log('🥬 Seeding produce...');

  const produceData = [
    // John's Organic Farm
    {
      farmerId: farmerProfiles[0].id,
      name: 'Organic Tomatoes',
      description: 'Fresh, vine-ripened organic tomatoes. Rich in lycopene and perfect for salads and cooking.',
      category: 'Vegetables',
      currentPrice: '45.00',
      quantityKg: '150.00',
      images: ['/images/produce/tomatoes.jpg', '/images/produce/tomatoes-2.jpg'],
      certifications: ['Organic India', 'FSSAI'],
      harvestDate: new Date('2025-11-20'),
      isOrganic: true,
      status: 'available' as const,
    },
    {
      farmerId: farmerProfiles[0].id,
      name: 'Organic Spinach',
      description: 'Tender, nutrient-rich organic spinach leaves. High in iron and vitamins.',
      category: 'Vegetables',
      currentPrice: '35.00',
      quantityKg: '80.00',
      images: ['/images/produce/spinach.jpg'],
      certifications: ['Organic India'],
      harvestDate: new Date('2025-11-22'),
      isOrganic: true,
      status: 'available' as const,
    },
    {
      farmerId: farmerProfiles[0].id,
      name: 'Organic Carrots',
      description: 'Sweet and crunchy organic carrots. Rich in beta-carotene.',
      category: 'Vegetables',
      currentPrice: '40.00',
      quantityKg: '120.00',
      images: ['/images/produce/carrots.jpg'],
      certifications: ['Organic India', 'FSSAI'],
      harvestDate: new Date('2025-11-18'),
      isOrganic: true,
      status: 'available' as const,
    },
    {
      farmerId: farmerProfiles[0].id,
      name: 'Organic Cauliflower',
      description: 'Fresh, white organic cauliflower. Perfect for various dishes.',
      category: 'Vegetables',
      currentPrice: '50.00',
      quantityKg: '90.00',
      images: ['/images/produce/cauliflower.jpg'],
      certifications: ['Organic India'],
      harvestDate: new Date('2025-11-21'),
      isOrganic: true,
      status: 'available' as const,
    },
    // Green Valley Farm
    {
      farmerId: farmerProfiles[1].id,
      name: 'Fresh Strawberries',
      description: 'Sweet and juicy organic strawberries. Handpicked at peak ripeness.',
      category: 'Fruits',
      currentPrice: '95.00',
      quantityKg: '50.00',
      images: ['/images/produce/strawberries.jpg', '/images/produce/strawberries-2.jpg'],
      certifications: ['Organic India', 'Fair Trade'],
      harvestDate: new Date('2025-11-23'),
      isOrganic: true,
      status: 'available' as const,
    },
    {
      farmerId: farmerProfiles[1].id,
      name: 'Organic Lettuce',
      description: 'Crisp and fresh organic lettuce. Perfect for salads.',
      category: 'Vegetables',
      currentPrice: '30.00',
      quantityKg: '60.00',
      images: ['/images/produce/lettuce.jpg'],
      certifications: ['Organic India', 'NPOP'],
      harvestDate: new Date('2025-11-22'),
      isOrganic: true,
      status: 'available' as const,
    },
    {
      farmerId: farmerProfiles[1].id,
      name: 'Organic Broccoli',
      description: 'Fresh organic broccoli florets. High in nutrients and fiber.',
      category: 'Vegetables',
      currentPrice: '55.00',
      quantityKg: '70.00',
      images: ['/images/produce/broccoli.jpg'],
      certifications: ['Organic India'],
      harvestDate: new Date('2025-11-20'),
      isOrganic: true,
      status: 'available' as const,
    },
    {
      farmerId: farmerProfiles[1].id,
      name: 'Fresh Blueberries',
      description: 'Plump and sweet organic blueberries. Rich in antioxidants.',
      category: 'Fruits',
      currentPrice: '100.00',
      quantityKg: '30.00',
      images: ['/images/produce/blueberries.jpg'],
      certifications: ['Organic India', 'Fair Trade'],
      harvestDate: new Date('2025-11-23'),
      isOrganic: true,
      status: 'available' as const,
    },
    // Sunrise Agriculture
    {
      farmerId: farmerProfiles[2].id,
      name: 'Fresh Green Beans',
      description: 'Tender and crisp green beans. Perfect for stir-fries.',
      category: 'Vegetables',
      currentPrice: '42.00',
      quantityKg: '100.00',
      images: ['/images/produce/green-beans.jpg'],
      certifications: ['FSSAI', 'GAP Certification'],
      harvestDate: new Date('2025-11-21'),
      isOrganic: false,
      status: 'available' as const,
    },
    {
      farmerId: farmerProfiles[2].id,
      name: 'Fresh Bell Peppers',
      description: 'Colorful and sweet bell peppers. Mix of red, yellow, and green.',
      category: 'Vegetables',
      currentPrice: '60.00',
      quantityKg: '85.00',
      images: ['/images/produce/bell-peppers.jpg', '/images/produce/bell-peppers-2.jpg'],
      certifications: ['FSSAI'],
      harvestDate: new Date('2025-11-20'),
      isOrganic: false,
      status: 'available' as const,
    },
    {
      farmerId: farmerProfiles[2].id,
      name: 'Fresh Cucumbers',
      description: 'Crisp and refreshing cucumbers. Great for salads and snacking.',
      category: 'Vegetables',
      currentPrice: '25.00',
      quantityKg: '120.00',
      images: ['/images/produce/cucumbers.jpg'],
      certifications: ['FSSAI'],
      harvestDate: new Date('2025-11-22'),
      isOrganic: false,
      status: 'available' as const,
    },
    {
      farmerId: farmerProfiles[2].id,
      name: 'Fresh Mangoes',
      description: 'Sweet and juicy Alphonso mangoes. King of fruits.',
      category: 'Fruits',
      currentPrice: '85.00',
      quantityKg: '75.00',
      images: ['/images/produce/mangoes.jpg'],
      certifications: ['FSSAI', 'GAP Certification'],
      harvestDate: new Date('2025-11-19'),
      isOrganic: false,
      status: 'available' as const,
    },
    {
      farmerId: farmerProfiles[2].id,
      name: 'Fresh Potatoes',
      description: 'High-quality potatoes. Versatile for all cooking methods.',
      category: 'Vegetables',
      currentPrice: '20.00',
      quantityKg: '200.00',
      images: ['/images/produce/potatoes.jpg'],
      certifications: ['FSSAI'],
      harvestDate: new Date('2025-11-15'),
      isOrganic: false,
      status: 'available' as const,
    },
    {
      farmerId: farmerProfiles[2].id,
      name: 'Fresh Onions',
      description: 'Premium quality onions. Essential kitchen staple.',
      category: 'Vegetables',
      currentPrice: '22.00',
      quantityKg: '180.00',
      images: ['/images/produce/onions.jpg'],
      certifications: ['FSSAI'],
      harvestDate: new Date('2025-11-16'),
      isOrganic: false,
      status: 'available' as const,
    },
    {
      farmerId: farmerProfiles[2].id,
      name: 'Fresh Bananas',
      description: 'Ripe and sweet bananas. Rich in potassium.',
      category: 'Fruits',
      currentPrice: '35.00',
      quantityKg: '150.00',
      images: ['/images/produce/bananas.jpg'],
      certifications: ['FSSAI'],
      harvestDate: new Date('2025-11-22'),
      isOrganic: false,
      status: 'available' as const,
    },
    // Additional products from different farms
    {
      farmerId: farmerProfiles[0].id,
      name: 'Organic Beetroot',
      description: 'Fresh organic beetroot. Rich in nutrients and natural sweetness.',
      category: 'Vegetables',
      currentPrice: '38.00',
      quantityKg: '65.00',
      images: ['/images/produce/beetroot.jpg'],
      certifications: ['Organic India'],
      harvestDate: new Date('2025-11-19'),
      isOrganic: true,
      status: 'available' as const,
    },
    {
      farmerId: farmerProfiles[1].id,
      name: 'Organic Kale',
      description: 'Nutrient-dense organic kale. Superfood for healthy living.',
      category: 'Vegetables',
      currentPrice: '48.00',
      quantityKg: '45.00',
      images: ['/images/produce/kale.jpg'],
      certifications: ['Organic India', 'NPOP'],
      harvestDate: new Date('2025-11-21'),
      isOrganic: true,
      status: 'available' as const,
    },
    {
      farmerId: farmerProfiles[1].id,
      name: 'Fresh Apples',
      description: 'Crisp and sweet apples. Great for snacking and desserts.',
      category: 'Fruits',
      currentPrice: '75.00',
      quantityKg: '90.00',
      images: ['/images/produce/apples.jpg'],
      certifications: ['Organic India'],
      harvestDate: new Date('2025-11-18'),
      isOrganic: true,
      status: 'available' as const,
    },
    {
      farmerId: farmerProfiles[2].id,
      name: 'Fresh Pumpkin',
      description: 'Fresh pumpkin. Perfect for soups and curries.',
      category: 'Vegetables',
      currentPrice: '28.00',
      quantityKg: '110.00',
      images: ['/images/produce/pumpkin.jpg'],
      certifications: ['FSSAI'],
      harvestDate: new Date('2025-11-17'),
      isOrganic: false,
      status: 'available' as const,
    },
    {
      farmerId: farmerProfiles[0].id,
      name: 'Organic Zucchini',
      description: 'Fresh organic zucchini. Low-calorie and versatile vegetable.',
      category: 'Vegetables',
      currentPrice: '52.00',
      quantityKg: '55.00',
      images: ['/images/produce/zucchini.jpg'],
      certifications: ['Organic India', 'FSSAI'],
      harvestDate: new Date('2025-11-20'),
      isOrganic: true,
      status: 'available' as const,
    },
  ];

  const produceItems = await db.insert(produce).values(produceData).returning();

  console.log(`✅ Created ${produceItems.length} produce items`);
  return produceItems;
}

async function seedOrders(buyerUsers: any[], produceItems: any[], farmerProfiles: any[]) {
  console.log('📦 Seeding orders...');

  const orderData = [
    // Order 1 - Delivered
    {
      orderNumber: 'ORD-2025001',
      userId: buyerUsers[0].id,
      status: 'delivered' as const,
      subtotal: '180.00',
      deliveryFee: '40.00',
      platformFee: '9.00',
      total: '229.00',
      paymentMethod: 'razorpay' as const,
      paymentStatus: 'completed' as const,
      deliveryAddress: {
        fullName: 'Alice Johnson',
        phone: '+91-9876543214',
        addressLine1: '123 MG Road',
        addressLine2: 'Near Metro Station',
        city: 'Pune',
        state: 'Maharashtra',
        pincode: '411001',
        landmark: 'Opposite Coffee Shop',
      },
      estimatedDelivery: new Date('2025-11-25'),
    },
    // Order 2 - Shipped
    {
      orderNumber: 'ORD-2025002',
      userId: buyerUsers[1].id,
      status: 'shipped' as const,
      subtotal: '315.00',
      deliveryFee: '40.00',
      platformFee: '15.75',
      total: '370.75',
      paymentMethod: 'razorpay' as const,
      paymentStatus: 'completed' as const,
      deliveryAddress: {
        fullName: 'Bob Williams',
        phone: '+91-9876543215',
        addressLine1: '456 Park Avenue',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001',
      },
      estimatedDelivery: new Date('2025-11-26'),
    },
    // Order 3 - Processing
    {
      orderNumber: 'ORD-2025003',
      userId: buyerUsers[2].id,
      status: 'processing' as const,
      subtotal: '2500.00',
      deliveryFee: '100.00',
      platformFee: '125.00',
      total: '2725.00',
      paymentMethod: 'razorpay' as const,
      paymentStatus: 'completed' as const,
      deliveryAddress: {
        fullName: 'Wholesome Restaurant',
        phone: '+91-9876543216',
        addressLine1: 'Shop 78, Food Court Plaza',
        addressLine2: 'Baner Road',
        city: 'Pune',
        state: 'Maharashtra',
        pincode: '411045',
      },
      estimatedDelivery: new Date('2025-11-27'),
    },
    // Order 4 - Confirmed
    {
      orderNumber: 'ORD-2025004',
      userId: buyerUsers[3].id,
      status: 'confirmed' as const,
      subtotal: '1800.00',
      deliveryFee: '80.00',
      platformFee: '90.00',
      total: '1970.00',
      paymentMethod: 'razorpay' as const,
      paymentStatus: 'completed' as const,
      deliveryAddress: {
        fullName: 'Fresh Grocery Store',
        phone: '+91-9876543217',
        addressLine1: '12 Market Street',
        city: 'Nashik',
        state: 'Maharashtra',
        pincode: '422001',
      },
      estimatedDelivery: new Date('2025-11-28'),
    },
    // Order 5 - Pending
    {
      orderNumber: 'ORD-2025005',
      userId: buyerUsers[4].id,
      status: 'pending' as const,
      subtotal: '4200.00',
      deliveryFee: '150.00',
      platformFee: '210.00',
      total: '4560.00',
      paymentMethod: 'razorpay' as const,
      paymentStatus: 'pending' as const,
      deliveryAddress: {
        fullName: 'Healthy Foods Brand',
        phone: '+91-9876543218',
        addressLine1: 'Industrial Area, Plot 23',
        city: 'Pune',
        state: 'Maharashtra',
        pincode: '411019',
      },
      estimatedDelivery: new Date('2025-11-30'),
    },
    // Order 6 - Delivered
    {
      orderNumber: 'ORD-2025006',
      userId: buyerUsers[0].id,
      status: 'delivered' as const,
      subtotal: '140.00',
      deliveryFee: '40.00',
      platformFee: '7.00',
      total: '187.00',
      paymentMethod: 'cod' as const,
      paymentStatus: 'completed' as const,
      deliveryAddress: {
        fullName: 'Alice Johnson',
        phone: '+91-9876543214',
        addressLine1: '123 MG Road',
        city: 'Pune',
        state: 'Maharashtra',
        pincode: '411001',
      },
      estimatedDelivery: new Date('2025-11-24'),
    },
    // Order 7 - Cancelled
    {
      orderNumber: 'ORD-2025007',
      userId: buyerUsers[1].id,
      status: 'cancelled' as const,
      subtotal: '225.00',
      deliveryFee: '40.00',
      platformFee: '11.25',
      total: '276.25',
      paymentMethod: 'razorpay' as const,
      paymentStatus: 'refunded' as const,
      deliveryAddress: {
        fullName: 'Bob Williams',
        phone: '+91-9876543215',
        addressLine1: '456 Park Avenue',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001',
      },
      estimatedDelivery: new Date('2025-11-26'),
    },
    // Order 8 - Delivered
    {
      orderNumber: 'ORD-2025008',
      userId: buyerUsers[2].id,
      status: 'delivered' as const,
      subtotal: '1950.00',
      deliveryFee: '80.00',
      platformFee: '97.50',
      total: '2127.50',
      paymentMethod: 'razorpay' as const,
      paymentStatus: 'completed' as const,
      deliveryAddress: {
        fullName: 'Wholesome Restaurant',
        phone: '+91-9876543216',
        addressLine1: 'Shop 78, Food Court Plaza',
        city: 'Pune',
        state: 'Maharashtra',
        pincode: '411045',
      },
      estimatedDelivery: new Date('2025-11-23'),
    },
    // Order 9 - Shipped
    {
      orderNumber: 'ORD-2025009',
      userId: buyerUsers[3].id,
      status: 'shipped' as const,
      subtotal: '3200.00',
      deliveryFee: '120.00',
      platformFee: '160.00',
      total: '3480.00',
      paymentMethod: 'razorpay' as const,
      paymentStatus: 'completed' as const,
      deliveryAddress: {
        fullName: 'Fresh Grocery Store',
        phone: '+91-9876543217',
        addressLine1: '12 Market Street',
        city: 'Nashik',
        state: 'Maharashtra',
        pincode: '422001',
      },
      estimatedDelivery: new Date('2025-11-27'),
    },
    // Order 10 - Processing
    {
      orderNumber: 'ORD-2025010',
      userId: buyerUsers[4].id,
      status: 'processing' as const,
      subtotal: '5600.00',
      deliveryFee: '200.00',
      platformFee: '280.00',
      total: '6080.00',
      paymentMethod: 'razorpay' as const,
      paymentStatus: 'completed' as const,
      deliveryAddress: {
        fullName: 'Healthy Foods Brand',
        phone: '+91-9876543218',
        addressLine1: 'Industrial Area, Plot 23',
        city: 'Pune',
        state: 'Maharashtra',
        pincode: '411019',
      },
      estimatedDelivery: new Date('2025-11-29'),
    },
  ];

  const ordersCreated = await db.insert(orders).values(orderData).returning();

  // Create order items for each order
  const orderItemsData = [
    // Order 1 items
    {
      orderId: ordersCreated[0].id,
      produceId: produceItems[0].id,
      farmerId: farmerProfiles[0].id,
      productName: 'Organic Tomatoes',
      quantityKg: '2.00',
      pricePerKg: '45.00',
      subtotal: '90.00',
      status: 'delivered' as const,
    },
    {
      orderId: ordersCreated[0].id,
      produceId: produceItems[1].id,
      farmerId: farmerProfiles[0].id,
      productName: 'Organic Spinach',
      quantityKg: '1.00',
      pricePerKg: '35.00',
      subtotal: '35.00',
      status: 'delivered' as const,
    },
    {
      orderId: ordersCreated[0].id,
      produceId: produceItems[10].id,
      farmerId: farmerProfiles[2].id,
      productName: 'Fresh Cucumbers',
      quantityKg: '2.20',
      pricePerKg: '25.00',
      subtotal: '55.00',
      status: 'delivered' as const,
    },
    // Order 2 items
    {
      orderId: ordersCreated[1].id,
      produceId: produceItems[4].id,
      farmerId: farmerProfiles[1].id,
      productName: 'Fresh Strawberries',
      quantityKg: '1.50',
      pricePerKg: '95.00',
      subtotal: '142.50',
      status: 'shipped' as const,
    },
    {
      orderId: ordersCreated[1].id,
      produceId: produceItems[17].id,
      farmerId: farmerProfiles[1].id,
      productName: 'Fresh Apples',
      quantityKg: '2.30',
      pricePerKg: '75.00',
      subtotal: '172.50',
      status: 'shipped' as const,
    },
    // Order 3 items (bulk)
    {
      orderId: ordersCreated[2].id,
      produceId: produceItems[12].id,
      farmerId: farmerProfiles[2].id,
      productName: 'Fresh Potatoes',
      quantityKg: '50.00',
      pricePerKg: '20.00',
      subtotal: '1000.00',
      status: 'processing' as const,
    },
    {
      orderId: ordersCreated[2].id,
      produceId: produceItems[13].id,
      farmerId: farmerProfiles[2].id,
      productName: 'Fresh Onions',
      quantityKg: '40.00',
      pricePerKg: '22.00',
      subtotal: '880.00',
      status: 'processing' as const,
    },
    {
      orderId: ordersCreated[2].id,
      produceId: produceItems[0].id,
      farmerId: farmerProfiles[0].id,
      productName: 'Organic Tomatoes',
      quantityKg: '13.78',
      pricePerKg: '45.00',
      subtotal: '620.00',
      status: 'processing' as const,
    },
    // Order 4 items
    {
      orderId: ordersCreated[3].id,
      produceId: produceItems[11].id,
      farmerId: farmerProfiles[2].id,
      productName: 'Fresh Mangoes',
      quantityKg: '20.00',
      pricePerKg: '85.00',
      subtotal: '1700.00',
      status: 'confirmed' as const,
    },
    {
      orderId: ordersCreated[3].id,
      produceId: produceItems[7].id,
      farmerId: farmerProfiles[1].id,
      productName: 'Fresh Blueberries',
      quantityKg: '1.00',
      pricePerKg: '100.00',
      subtotal: '100.00',
      status: 'confirmed' as const,
    },
    // Order 5 items (brand bulk order)
    {
      orderId: ordersCreated[4].id,
      produceId: produceItems[4].id,
      farmerId: farmerProfiles[1].id,
      productName: 'Fresh Strawberries',
      quantityKg: '30.00',
      pricePerKg: '95.00',
      subtotal: '2850.00',
      status: 'pending' as const,
    },
    {
      orderId: ordersCreated[4].id,
      produceId: produceItems[7].id,
      farmerId: farmerProfiles[1].id,
      productName: 'Fresh Blueberries',
      quantityKg: '15.00',
      pricePerKg: '90.00',
      subtotal: '1350.00',
      status: 'pending' as const,
    },
    // Order 6 items
    {
      orderId: ordersCreated[5].id,
      produceId: produceItems[2].id,
      farmerId: farmerProfiles[0].id,
      productName: 'Organic Carrots',
      quantityKg: '2.50',
      pricePerKg: '40.00',
      subtotal: '100.00',
      status: 'delivered' as const,
    },
    {
      orderId: ordersCreated[5].id,
      produceId: produceItems[15].id,
      farmerId: farmerProfiles[0].id,
      productName: 'Organic Beetroot',
      quantityKg: '1.05',
      pricePerKg: '38.00',
      subtotal: '40.00',
      status: 'delivered' as const,
    },
    // Order 7 items (cancelled)
    {
      orderId: ordersCreated[6].id,
      produceId: produceItems[9].id,
      farmerId: farmerProfiles[2].id,
      productName: 'Fresh Bell Peppers',
      quantityKg: '3.75',
      pricePerKg: '60.00',
      subtotal: '225.00',
      status: 'cancelled' as const,
    },
    // Order 8 items
    {
      orderId: ordersCreated[7].id,
      produceId: produceItems[6].id,
      farmerId: farmerProfiles[1].id,
      productName: 'Organic Broccoli',
      quantityKg: '15.00',
      pricePerKg: '55.00',
      subtotal: '825.00',
      status: 'delivered' as const,
    },
    {
      orderId: ordersCreated[7].id,
      produceId: produceItems[5].id,
      farmerId: farmerProfiles[1].id,
      productName: 'Organic Lettuce',
      quantityKg: '12.50',
      pricePerKg: '30.00',
      subtotal: '375.00',
      status: 'delivered' as const,
    },
    {
      orderId: ordersCreated[7].id,
      produceId: produceItems[16].id,
      farmerId: farmerProfiles[1].id,
      productName: 'Organic Kale',
      quantityKg: '15.63',
      pricePerKg: '48.00',
      subtotal: '750.00',
      status: 'delivered' as const,
    },
    // Order 9 items
    {
      orderId: ordersCreated[8].id,
      produceId: produceItems[14].id,
      farmerId: farmerProfiles[2].id,
      productName: 'Fresh Bananas',
      quantityKg: '50.00',
      pricePerKg: '35.00',
      subtotal: '1750.00',
      status: 'shipped' as const,
    },
    {
      orderId: ordersCreated[8].id,
      produceId: produceItems[17].id,
      farmerId: farmerProfiles[1].id,
      productName: 'Fresh Apples',
      quantityKg: '18.00',
      pricePerKg: '75.00',
      subtotal: '1350.00',
      status: 'shipped' as const,
    },
    {
      orderId: ordersCreated[8].id,
      produceId: produceItems[11].id,
      farmerId: farmerProfiles[2].id,
      productName: 'Fresh Mangoes',
      quantityKg: '1.29',
      pricePerKg: '85.00',
      subtotal: '100.00',
      status: 'shipped' as const,
    },
    // Order 10 items (large brand order)
    {
      orderId: ordersCreated[9].id,
      produceId: produceItems[0].id,
      farmerId: farmerProfiles[0].id,
      productName: 'Organic Tomatoes',
      quantityKg: '60.00',
      pricePerKg: '45.00',
      subtotal: '2700.00',
      status: 'processing' as const,
    },
    {
      orderId: ordersCreated[9].id,
      produceId: produceItems[2].id,
      farmerId: farmerProfiles[0].id,
      productName: 'Organic Carrots',
      quantityKg: '40.00',
      pricePerKg: '40.00',
      subtotal: '1600.00',
      status: 'processing' as const,
    },
    {
      orderId: ordersCreated[9].id,
      produceId: produceItems[3].id,
      farmerId: farmerProfiles[0].id,
      productName: 'Organic Cauliflower',
      quantityKg: '26.00',
      pricePerKg: '50.00',
      subtotal: '1300.00',
      status: 'processing' as const,
    },
  ];

  const orderItemsCreated = await db.insert(orderItems).values(orderItemsData).returning();

  console.log(`✅ Created ${ordersCreated.length} orders with ${orderItemsCreated.length} order items`);
  return { ordersCreated, orderItemsCreated };
}

async function seedReviews(buyerUsers: any[], produceItems: any[], ordersCreated: any[]) {
  console.log('⭐ Seeding reviews...');

  const reviewsData = [
    {
      userId: buyerUsers[0].id,
      produceId: produceItems[0].id,
      orderId: ordersCreated[0].id,
      rating: 5,
      comment: 'Absolutely fresh and delicious tomatoes! The quality is outstanding. Will definitely order again.',
      images: [],
      isVerified: true,
      helpfulCount: 12,
    },
    {
      userId: buyerUsers[0].id,
      produceId: produceItems[1].id,
      orderId: ordersCreated[0].id,
      rating: 5,
      comment: 'Best organic spinach I have purchased. Very fresh and clean.',
      images: [],
      isVerified: true,
      helpfulCount: 8,
    },
    {
      userId: buyerUsers[0].id,
      produceId: produceItems[2].id,
      orderId: ordersCreated[5].id,
      rating: 4,
      comment: 'Good quality carrots. Sweet and crunchy.',
      images: [],
      isVerified: true,
      helpfulCount: 5,
    },
    {
      userId: buyerUsers[1].id,
      produceId: produceItems[4].id,
      orderId: ordersCreated[1].id,
      rating: 5,
      comment: 'These strawberries are amazing! So sweet and juicy. Perfect for my family.',
      images: ['/images/reviews/strawberries-review.jpg'],
      isVerified: true,
      helpfulCount: 15,
    },
    {
      userId: buyerUsers[1].id,
      produceId: produceItems[17].id,
      orderId: ordersCreated[1].id,
      rating: 4,
      comment: 'Fresh apples, good taste. Slightly expensive but worth it.',
      images: [],
      isVerified: true,
      helpfulCount: 6,
    },
    {
      userId: buyerUsers[2].id,
      produceId: produceItems[12].id,
      orderId: ordersCreated[2].id,
      rating: 5,
      comment: 'Excellent quality potatoes for our restaurant. Consistent quality in bulk orders.',
      images: [],
      isVerified: true,
      helpfulCount: 20,
    },
    {
      userId: buyerUsers[2].id,
      produceId: produceItems[6].id,
      orderId: ordersCreated[7].id,
      rating: 5,
      comment: 'Perfect broccoli for our salad bar. Customers love it!',
      images: [],
      isVerified: true,
      helpfulCount: 18,
    },
    {
      userId: buyerUsers[2].id,
      produceId: produceItems[5].id,
      orderId: ordersCreated[7].id,
      rating: 4,
      comment: 'Good quality lettuce. Fresh and crisp.',
      images: [],
      isVerified: true,
      helpfulCount: 10,
    },
    {
      userId: buyerUsers[3].id,
      produceId: produceItems[11].id,
      orderId: ordersCreated[3].id,
      rating: 5,
      comment: 'Best Alphonso mangoes! Our customers are very happy. Will order more.',
      images: ['/images/reviews/mangoes-review.jpg'],
      isVerified: true,
      helpfulCount: 22,
    },
    {
      userId: buyerUsers[3].id,
      produceId: produceItems[14].id,
      orderId: ordersCreated[8].id,
      rating: 4,
      comment: 'Good quality bananas. Ripe and perfect for our store.',
      images: [],
      isVerified: true,
      helpfulCount: 9,
    },
    {
      userId: buyerUsers[3].id,
      produceId: produceItems[17].id,
      orderId: ordersCreated[8].id,
      rating: 5,
      comment: 'Excellent apples! Our customers love the quality.',
      images: [],
      isVerified: true,
      helpfulCount: 14,
    },
    {
      userId: buyerUsers[0].id,
      produceId: produceItems[10].id,
      orderId: ordersCreated[0].id,
      rating: 4,
      comment: 'Fresh cucumbers, good for salads. Delivered on time.',
      images: [],
      isVerified: true,
      helpfulCount: 7,
    },
    {
      userId: buyerUsers[0].id,
      produceId: produceItems[15].id,
      orderId: ordersCreated[5].id,
      rating: 5,
      comment: 'Amazing beetroot quality! Very fresh and organic.',
      images: [],
      isVerified: true,
      helpfulCount: 11,
    },
    {
      userId: buyerUsers[2].id,
      produceId: produceItems[16].id,
      orderId: ordersCreated[7].id,
      rating: 5,
      comment: 'Excellent kale! Perfect for our healthy menu items.',
      images: [],
      isVerified: true,
      helpfulCount: 16,
    },
    {
      userId: buyerUsers[2].id,
      produceId: produceItems[0].id,
      orderId: ordersCreated[2].id,
      rating: 4,
      comment: 'Good organic tomatoes. Consistent quality for bulk orders.',
      images: [],
      isVerified: true,
      helpfulCount: 13,
    },
  ];

  const reviewsCreated = await db.insert(reviews).values(reviewsData).returning();

  console.log(`✅ Created ${reviewsCreated.length} reviews`);
  return reviewsCreated;
}

async function seedBatches(farmerProfiles: any[]) {
  console.log('📊 Seeding batches...');

  const batchesData = [
    {
      farmerId: farmerProfiles[0].id,
      produceName: 'Organic Tomatoes - Summer Harvest',
      quantityKg: '500.00',
      quantityCommitted: '250.00',
      harvestDate: new Date('2025-12-01'),
      qualityScore: '4.8',
      qualityCheckStatus: 'passed' as const,
      status: 'available' as const,
    },
    {
      farmerId: farmerProfiles[0].id,
      produceName: 'Organic Carrots - Batch A',
      quantityKg: '300.00',
      quantityCommitted: '0.00',
      harvestDate: new Date('2025-12-05'),
      qualityScore: null,
      qualityCheckStatus: 'pending' as const,
      status: 'available' as const,
    },
    {
      farmerId: farmerProfiles[1].id,
      produceName: 'Fresh Strawberries - Premium',
      quantityKg: '150.00',
      quantityCommitted: '120.00',
      harvestDate: new Date('2025-11-28'),
      qualityScore: '4.9',
      qualityCheckStatus: 'passed' as const,
      status: 'committed' as const,
    },
    {
      farmerId: farmerProfiles[1].id,
      produceName: 'Organic Lettuce - Winter Batch',
      quantityKg: '200.00',
      quantityCommitted: '80.00',
      harvestDate: new Date('2025-11-30'),
      qualityScore: '4.7',
      qualityCheckStatus: 'passed' as const,
      status: 'available' as const,
    },
    {
      farmerId: farmerProfiles[2].id,
      produceName: 'Fresh Mangoes - Alphonso Special',
      quantityKg: '400.00',
      quantityCommitted: '400.00',
      harvestDate: new Date('2025-11-25'),
      qualityScore: '4.9',
      qualityCheckStatus: 'passed' as const,
      status: 'committed' as const,
    },
  ];

  const batchesCreated = await db.insert(batches).values(batchesData).returning();

  console.log(`✅ Created ${batchesCreated.length} batches`);
  return batchesCreated;
}

async function main() {
  console.log('🌱 Starting database seed...\n');

  try {
    // Clear existing data
    await clearDatabase();

    // Seed users
    const { adminUser, farmerUsers, buyerUsers } = await seedUsers();

    // Seed farmers
    const farmerProfiles = await seedFarmers(farmerUsers);

    // Seed produce
    const produceItems = await seedProduce(farmerProfiles);

    // Seed orders
    const { ordersCreated, orderItemsCreated } = await seedOrders(buyerUsers, produceItems, farmerProfiles);

    // Seed reviews
    const reviewsCreated = await seedReviews(buyerUsers, produceItems, ordersCreated);

    // Seed batches
    const batchesCreated = await seedBatches(farmerProfiles);

    console.log('\n✨ Database seeded successfully!');
    console.log('\n📊 Summary:');
    console.log(`   - Users: ${1 + farmerUsers.length + buyerUsers.length}`);
    console.log(`   - Farmers: ${farmerProfiles.length}`);
    console.log(`   - Products: ${produceItems.length}`);
    console.log(`   - Orders: ${ordersCreated.length}`);
    console.log(`   - Order Items: ${orderItemsCreated.length}`);
    console.log(`   - Reviews: ${reviewsCreated.length}`);
    console.log(`   - Batches: ${batchesCreated.length}`);
    console.log('\n🔑 Login Credentials:');
    console.log('   Admin: admin@frmx.com / Admin@123');
    console.log('   Farmers: {email}@{farm}.com / Farmer@123');
    console.log('   Buyers: {name}@{domain}.com / Buyer@123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  }
}

main();
