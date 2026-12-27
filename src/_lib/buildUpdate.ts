export default function buildUpdate <T extends object>(
  table: string,
  id:string,
  data: T,
  allowed: readonly (keyof T & string)[]
)  {
  const cols = allowed.filter((k) => data[k] !== undefined);
  const values: unknown[] = cols.map((k) => data[k]);
  values.unshift(id);

  const text =
    `UPDATE ${table}
    SET ${cols.map((c, i) => `${c} = $${i+2}`).join(", ")}
    WHERE id = $1
    RETURNING * `
  return { text, values };
};
