export default function buildInsert <T extends object>(
  table: string,
  data: T,
  allowed: readonly (keyof T & string)[]
)  {
  const cols = allowed.filter((k) => data[k] !== undefined);
  const values: unknown[] = cols.map((k) => data[k]);
  const text =
    `INSERT INTO ${table} (${cols.map((c) => `"${c}"`).join(", ")}) ` +
    `VALUES (${cols.map((_, i) => `$${i + 1}`).join(", ")}) ` +
    `RETURNING *`;
  return { text, values };
};
