import { Pool } from "pg";
import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import * as schema from "./schema";

let _pool: Pool | null = null;
let _db: NodePgDatabase<typeof schema> | null = null;

export const db = new Proxy({} as NodePgDatabase<typeof schema>, {
  get(_, prop) {
    if (!_db) {
      const DATABASE_URL = process.env.DATABASE_URL;
      if (!DATABASE_URL) {
        throw new Error("DATABASE_URL is not set");
      }
      _pool = new Pool({ connectionString: DATABASE_URL });
      _db = drizzle(_pool, { schema });
    }
    return (_db as any)[prop];
  },
});

export type DB = NodePgDatabase<typeof schema>;
