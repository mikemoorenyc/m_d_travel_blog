import { z } from "astro/zod";

export const optionalFromNull = <T extends z.ZodType>(schema: T) =>
  z.preprocess(v => (v === null ? undefined : v), schema.optional());
