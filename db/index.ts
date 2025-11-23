import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import * as schema from './schema';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL environment variable is not set');
}

// Create the connection
const sql = neon(process.env.DATABASE_URL);

// Create the drizzle instance with schema
export const db = drizzle(sql, { schema });

// Export schema for use in other files
export * from './schema';
