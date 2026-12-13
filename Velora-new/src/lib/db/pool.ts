import pg from 'pg';

const { Pool } = pg;

declare global {
  var __veloraPgPool: pg.Pool | undefined;
}

const connectionString =
  process.env.DATABASE_URL ?? 'postgresql://pak-hakim@localhost:5432/velora_new';

export function getDbPool(): pg.Pool {
  if (!globalThis.__veloraPgPool) {
    globalThis.__veloraPgPool = new Pool({
      connectionString,
      max: 10,
      idleTimeoutMillis: 30000,
    });
  }
  return globalThis.__veloraPgPool;
}

export async function dbQuery<T extends pg.QueryResultRow = pg.QueryResultRow>(
  text: string,
  params: unknown[] = [],
): Promise<pg.QueryResult<T>> {
  const pool = getDbPool();
  return pool.query<T>(text, params);
}
