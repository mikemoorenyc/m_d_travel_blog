import { z } from "astro/zod";
import {ZDefaultContentData } from "./defaults";
import { optionalFromNull } from "@/_lib/removeNulls";

export const ZTrip = ZDefaultContentData.extend({
  emoji: z.string().default("🗺️"),
  tagline: z.string().nullable().default(null),
  year: z.number().gt(1000).nullable().default(null),
  start_date: z.coerce.date().nullable().default(null),
  end_date: z.coerce.date().nullable().default(null),
  color: z.string().default("#ffffff"),
})

export type TTrip = z.infer<typeof ZTrip>
