import { z } from "astro/zod";

export const ZDefaultBaseData = z.object({
  title: z.string(),
  id: z.string(),
  slug: z.string(),
  created_at: z.coerce.date().default(new Date()),
  updated_at: z.coerce.date().default(new Date()),
});
export type TDefaultBaseData = z.infer<typeof ZDefaultBaseData>;
