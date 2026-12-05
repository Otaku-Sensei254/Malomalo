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

class ChainableMock {
  then(_resolve: (value: unknown[]) => void, _reject?: (err: unknown) => void): void {
    _resolve([]);
  }
  values(_obj: Record<string, unknown>): this {
    return this;
  }
  set(_obj: Record<string, unknown>): this {
    return this;
  }
  from(_table: unknown): this {
    return this;
  }
  where(_cond: unknown): this {
    return this;
  }
  orderBy(..._cols: unknown[]): this {
    return this;
  }
  returning(): unknown[] {
    return [];
  }
}

const chainableMock = new ChainableMock();
const noop = (): void => undefined;

const mockDb = new Proxy({} as DB, {
  get(_target, prop: string | symbol) {
    const key = prop as string;
    if (["insert", "select", "update", "delete"].includes(key)) {
      return () => chainableMock;
    }
    return noop;
  },
});

export const db = new Proxy({} as DB, {
  get(_target, prop: string | symbol) {
    const target = process.env.DATABASE_URL ? realDb() : mockDb;
    return (target as DB)[prop as keyof DB];
  },
});
