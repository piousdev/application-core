import { Pool } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-serverless";
import { env } from "@/lib/env";
import * as schema from "./schema";

// Create a connection pool for Neon
const pool = new Pool({ connectionString: env.DATABASE_URL });

// Initialize Drizzle with the pool and schema
export const db = drizzle(pool, { schema });

// Export all schema exports for convenience
export * from "./schema";
