import { Pool } from "pg";
import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import * as schema from "./schema";

export type DB = NodePgDatabase<typeof schema>;

let _pool: Pool | null = null;
let _db: DB | null = null;

function realDb(): DB {
  if (_db) return _db;
  const DATABASE_URL = process.env.DATABASE_URL;
  if (!DATABASE_URL) throw new Error("DATABASE_URL is not set");
  _pool = new Pool({ connectionString: DATABASE_URL });
  _db = drizzle(_pool, { schema });
  return _db;
}

// Thenable chainable mock used when DATABASE_URL is not configured.
// Keeps the app runnable without a database; all operations are no-ops.
class Chainable {
  result: any[] = [];
  then(resolve: (value: any[]) => void, _reject?: (err: any) => void): void {
    resolve(this.result);
  }
  values(_obj: Record<string, any>) {
    this.result = [{ id: "mock-id" }];
    return this;
  }
  set(_obj: Record<string, any>) {
    this.result = [{}];
    return this;
  }
  from(_table: any) {
    return this;
  }
  where(_cond: any) {
    return this;
  }
  orderBy(..._cols: any[]) {
    return this;
  }
  returning() {
    return this;
  }
}

const mockDb = new Proxy({} as DB, {
  get(_target, prop: string) {
    if (["insert", "select", "update", "delete"].includes(prop)) {
      return () => new Chainable();
    }
    return () => undefined;
  },
});

export const db = new Proxy({} as DB, {
  get(_target, prop: string) {
    const target = process.env.DATABASE_URL ? realDb() : mockDb;
    return (target as any)[prop];
  },
});
