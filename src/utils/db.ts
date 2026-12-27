import pg from 'pg';

export const pool = new pg.Pool({ connectionString: import.meta.env.POSTGRES_URL });


export async function withTransaction(fn:Function) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await fn(client);
    await client.query('COMMIT');
    return result;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}
