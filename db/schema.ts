import { pgTable, serial, text, varchar, integer, decimal, timestamp, boolean, jsonb, uniqueIndex, index, pgEnum } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Enums
export const userRoleEnum = pgEnum('user_role', ['buyer', 'farmer', 'admin']);
export const buyerTypeEnum = pgEnum('buyer_type', ['retail', 'bulk', 'brand']);
export const verificationStatusEnum = pgEnum('verification_status', ['pending', 'verified', 'rejected']);
export const produceStatusEnum = pgEnum('produce_status', ['available', 'out_of_stock', 'discontinued']);
export const orderStatusEnum = pgEnum('order_status', ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']);
export const paymentStatusEnum = pgEnum('payment_status', ['pending', 'completed', 'failed', 'refunded']);
export const paymentMethodEnum = pgEnum('payment_method', ['razorpay', 'cod', 'wallet']);
export const orderItemStatusEnum = pgEnum('order_item_status', ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled']);
export const batchStatusEnum = pgEnum('batch_status', ['available', 'committed', 'harvested', 'expired']);
export const qualityCheckStatusEnum = pgEnum('quality_check_status', ['pending', 'passed', 'failed']);
export const notificationTypeEnum = pgEnum('notification_type', ['order', 'payment', 'delivery', 'review', 'system', 'promotion']);

// 1. Users Table
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  password: varchar('password', { length: 255 }).notNull(),
  role: userRoleEnum('role').notNull().default('buyer'),
  buyerType: buyerTypeEnum('buyer_type'),
  fullName: varchar('full_name', { length: 255 }).notNull(),
  phone: varchar('phone', { length: 20 }),
  isVerified: boolean('is_verified').notNull().default(false),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
}, (table) => ({
  emailIdx: uniqueIndex('users_email_idx').on(table.email),
  roleIdx: index('users_role_idx').on(table.role),
}));

// 2. Farmers Table
export const farmers = pgTable('farmers', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  farmName: varchar('farm_name', { length: 255 }).notNull(),
  location: varchar('location', { length: 500 }).notNull(),
  rating: decimal('rating', { precision: 3, scale: 2 }).default('0'),
  certifications: jsonb('certifications').$type<string[]>().default([]),
  verificationStatus: verificationStatusEnum('verification_status').notNull().default('pending'),
  bankDetails: jsonb('bank_details').$type<{
    accountNumber?: string;
    ifscCode?: string;
    accountHolderName?: string;
    bankName?: string;
  }>(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
}, (table) => ({
  userIdIdx: uniqueIndex('farmers_user_id_idx').on(table.userId),
  verificationStatusIdx: index('farmers_verification_status_idx').on(table.verificationStatus),
}));

// 3. Produce Table
export const produce = pgTable('produce', {
  id: serial('id').primaryKey(),
  farmerId: integer('farmer_id').notNull().references(() => farmers.id, { onDelete: 'cascade' }),
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description'),
  category: varchar('category', { length: 100 }).notNull(),
  currentPrice: decimal('current_price', { precision: 10, scale: 2 }).notNull(),
  quantityKg: decimal('quantity_kg', { precision: 10, scale: 2 }).notNull(),
  images: jsonb('images').$type<string[]>().default([]),
  certifications: jsonb('certifications').$type<string[]>().default([]),
  harvestDate: timestamp('harvest_date'),
  isOrganic: boolean('is_organic').notNull().default(false),
  status: produceStatusEnum('status').notNull().default('available'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
}, (table) => ({
  farmerIdIdx: index('produce_farmer_id_idx').on(table.farmerId),
  categoryIdx: index('produce_category_idx').on(table.category),
  statusIdx: index('produce_status_idx').on(table.status),
  isOrganicIdx: index('produce_is_organic_idx').on(table.isOrganic),
}));

// 4. Orders Table
export const orders = pgTable('orders', {
  id: serial('id').primaryKey(),
  orderNumber: varchar('order_number', { length: 50 }).notNull().unique(),
  userId: integer('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  status: orderStatusEnum('status').notNull().default('pending'),
  subtotal: decimal('subtotal', { precision: 10, scale: 2 }).notNull(),
  deliveryFee: decimal('delivery_fee', { precision: 10, scale: 2 }).notNull().default('0'),
  platformFee: decimal('platform_fee', { precision: 10, scale: 2 }).notNull().default('0'),
  total: decimal('total', { precision: 10, scale: 2 }).notNull(),
  paymentMethod: paymentMethodEnum('payment_method').notNull(),
  paymentStatus: paymentStatusEnum('payment_status').notNull().default('pending'),
  deliveryAddress: jsonb('delivery_address').$type<{
    fullName: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    pincode: string;
    landmark?: string;
  }>().notNull(),
  estimatedDelivery: timestamp('estimated_delivery'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
}, (table) => ({
  orderNumberIdx: uniqueIndex('orders_order_number_idx').on(table.orderNumber),
  userIdIdx: index('orders_user_id_idx').on(table.userId),
  statusIdx: index('orders_status_idx').on(table.status),
  paymentStatusIdx: index('orders_payment_status_idx').on(table.paymentStatus),
  createdAtIdx: index('orders_created_at_idx').on(table.createdAt),
}));

// 5. Order Items Table
export const orderItems = pgTable('order_items', {
  id: serial('id').primaryKey(),
  orderId: integer('order_id').notNull().references(() => orders.id, { onDelete: 'cascade' }),
  produceId: integer('produce_id').notNull().references(() => produce.id),
  farmerId: integer('farmer_id').notNull().references(() => farmers.id),
  productName: varchar('product_name', { length: 255 }).notNull(),
  quantityKg: decimal('quantity_kg', { precision: 10, scale: 2 }).notNull(),
  pricePerKg: decimal('price_per_kg', { precision: 10, scale: 2 }).notNull(),
  subtotal: decimal('subtotal', { precision: 10, scale: 2 }).notNull(),
  status: orderItemStatusEnum('status').notNull().default('pending'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
}, (table) => ({
  orderIdIdx: index('order_items_order_id_idx').on(table.orderId),
  produceIdIdx: index('order_items_produce_id_idx').on(table.produceId),
  farmerIdIdx: index('order_items_farmer_id_idx').on(table.farmerId),
}));

// 6. Cart Table
export const cart = pgTable('cart', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  produceId: integer('produce_id').notNull().references(() => produce.id, { onDelete: 'cascade' }),
  quantityKg: decimal('quantity_kg', { precision: 10, scale: 2 }).notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
}, (table) => ({
  userProduceIdx: uniqueIndex('cart_user_produce_idx').on(table.userId, table.produceId),
  userIdIdx: index('cart_user_id_idx').on(table.userId),
}));

// 7. Reviews Table
export const reviews = pgTable('reviews', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  produceId: integer('produce_id').notNull().references(() => produce.id, { onDelete: 'cascade' }),
  orderId: integer('order_id').references(() => orders.id, { onDelete: 'set null' }),
  rating: integer('rating').notNull(),
  comment: text('comment'),
  images: jsonb('images').$type<string[]>().default([]),
  isVerified: boolean('is_verified').notNull().default(false),
  helpfulCount: integer('helpful_count').notNull().default(0),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
}, (table) => ({
  produceIdIdx: index('reviews_produce_id_idx').on(table.produceId),
  userIdIdx: index('reviews_user_id_idx').on(table.userId),
  ratingIdx: index('reviews_rating_idx').on(table.rating),
  isVerifiedIdx: index('reviews_is_verified_idx').on(table.isVerified),
}));

// 8. Batches Table
export const batches = pgTable('batches', {
  id: serial('id').primaryKey(),
  farmerId: integer('farmer_id').notNull().references(() => farmers.id, { onDelete: 'cascade' }),
  produceName: varchar('produce_name', { length: 255 }).notNull(),
  quantityKg: decimal('quantity_kg', { precision: 10, scale: 2 }).notNull(),
  quantityCommitted: decimal('quantity_committed', { precision: 10, scale: 2 }).notNull().default('0'),
  harvestDate: timestamp('harvest_date').notNull(),
  qualityScore: decimal('quality_score', { precision: 3, scale: 2 }),
  qualityCheckStatus: qualityCheckStatusEnum('quality_check_status').notNull().default('pending'),
  status: batchStatusEnum('status').notNull().default('available'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
}, (table) => ({
  farmerIdIdx: index('batches_farmer_id_idx').on(table.farmerId),
  statusIdx: index('batches_status_idx').on(table.status),
  harvestDateIdx: index('batches_harvest_date_idx').on(table.harvestDate),
}));

// 9. Payments Table
export const payments = pgTable('payments', {
  id: serial('id').primaryKey(),
  orderId: integer('order_id').notNull().references(() => orders.id, { onDelete: 'cascade' }),
  userId: integer('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  amount: decimal('amount', { precision: 10, scale: 2 }).notNull(),
  razorpayOrderId: varchar('razorpay_order_id', { length: 255 }),
  razorpayPaymentId: varchar('razorpay_payment_id', { length: 255 }),
  status: paymentStatusEnum('status').notNull().default('pending'),
  metadata: jsonb('metadata').$type<Record<string, any>>(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
}, (table) => ({
  orderIdIdx: index('payments_order_id_idx').on(table.orderId),
  userIdIdx: index('payments_user_id_idx').on(table.userId),
  razorpayOrderIdIdx: index('payments_razorpay_order_id_idx').on(table.razorpayOrderId),
  statusIdx: index('payments_status_idx').on(table.status),
}));

// 10. Notifications Table
export const notifications = pgTable('notifications', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  type: notificationTypeEnum('type').notNull(),
  title: varchar('title', { length: 255 }).notNull(),
  message: text('message').notNull(),
  isRead: boolean('is_read').notNull().default(false),
  link: varchar('link', { length: 500 }),
  createdAt: timestamp('created_at').notNull().defaultNow(),
}, (table) => ({
  userIdIdx: index('notifications_user_id_idx').on(table.userId),
  isReadIdx: index('notifications_is_read_idx').on(table.isRead),
  createdAtIdx: index('notifications_created_at_idx').on(table.createdAt),
}));

// 11. Price History Table
export const priceHistory = pgTable('price_history', {
  id: serial('id').primaryKey(),
  produceId: integer('produce_id').notNull().references(() => produce.id, { onDelete: 'cascade' }),
  price: decimal('price', { precision: 10, scale: 2 }).notNull(),
  recordedAt: timestamp('recorded_at').notNull().defaultNow(),
}, (table) => ({
  produceRecordedIdx: index('price_history_produce_recorded_idx').on(table.produceId, table.recordedAt),
  produceIdIdx: index('price_history_produce_id_idx').on(table.produceId),
}));

// Relations
export const usersRelations = relations(users, ({ one, many }) => ({
  farmer: one(farmers, {
    fields: [users.id],
    references: [farmers.userId],
  }),
  orders: many(orders),
  cart: many(cart),
  reviews: many(reviews),
  payments: many(payments),
  notifications: many(notifications),
}));

export const farmersRelations = relations(farmers, ({ one, many }) => ({
  user: one(users, {
    fields: [farmers.userId],
    references: [users.id],
  }),
  produce: many(produce),
  batches: many(batches),
  orderItems: many(orderItems),
}));

export const produceRelations = relations(produce, ({ one, many }) => ({
  farmer: one(farmers, {
    fields: [produce.farmerId],
    references: [farmers.id],
  }),
  orderItems: many(orderItems),
  cart: many(cart),
  reviews: many(reviews),
  priceHistory: many(priceHistory),
}));

export const ordersRelations = relations(orders, ({ one, many }) => ({
  user: one(users, {
    fields: [orders.userId],
    references: [users.id],
  }),
  orderItems: many(orderItems),
  payments: many(payments),
  reviews: many(reviews),
}));

export const orderItemsRelations = relations(orderItems, ({ one }) => ({
  order: one(orders, {
    fields: [orderItems.orderId],
    references: [orders.id],
  }),
  produce: one(produce, {
    fields: [orderItems.produceId],
    references: [produce.id],
  }),
  farmer: one(farmers, {
    fields: [orderItems.farmerId],
    references: [farmers.id],
  }),
}));

export const cartRelations = relations(cart, ({ one }) => ({
  user: one(users, {
    fields: [cart.userId],
    references: [users.id],
  }),
  produce: one(produce, {
    fields: [cart.produceId],
    references: [produce.id],
  }),
}));

export const reviewsRelations = relations(reviews, ({ one }) => ({
  user: one(users, {
    fields: [reviews.userId],
    references: [users.id],
  }),
  produce: one(produce, {
    fields: [reviews.produceId],
    references: [produce.id],
  }),
  order: one(orders, {
    fields: [reviews.orderId],
    references: [orders.id],
  }),
}));

export const batchesRelations = relations(batches, ({ one }) => ({
  farmer: one(farmers, {
    fields: [batches.farmerId],
    references: [farmers.id],
  }),
}));

export const paymentsRelations = relations(payments, ({ one }) => ({
  order: one(orders, {
    fields: [payments.orderId],
    references: [orders.id],
  }),
  user: one(users, {
    fields: [payments.userId],
    references: [users.id],
  }),
}));

export const notificationsRelations = relations(notifications, ({ one }) => ({
  user: one(users, {
    fields: [notifications.userId],
    references: [users.id],
  }),
}));

export const priceHistoryRelations = relations(priceHistory, ({ one }) => ({
  produce: one(produce, {
    fields: [priceHistory.produceId],
    references: [produce.id],
  }),
}));

// Export types
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type Farmer = typeof farmers.$inferSelect;
export type NewFarmer = typeof farmers.$inferInsert;
export type Produce = typeof produce.$inferSelect;
export type NewProduce = typeof produce.$inferInsert;
export type Order = typeof orders.$inferSelect;
export type NewOrder = typeof orders.$inferInsert;
export type OrderItem = typeof orderItems.$inferSelect;
export type NewOrderItem = typeof orderItems.$inferInsert;
export type Cart = typeof cart.$inferSelect;
export type NewCart = typeof cart.$inferInsert;
export type Review = typeof reviews.$inferSelect;
export type NewReview = typeof reviews.$inferInsert;
export type Batch = typeof batches.$inferSelect;
export type NewBatch = typeof batches.$inferInsert;
export type Payment = typeof payments.$inferSelect;
export type NewPayment = typeof payments.$inferInsert;
export type Notification = typeof notifications.$inferSelect;
export type NewNotification = typeof notifications.$inferInsert;
export type PriceHistory = typeof priceHistory.$inferSelect;
export type NewPriceHistory = typeof priceHistory.$inferInsert;
