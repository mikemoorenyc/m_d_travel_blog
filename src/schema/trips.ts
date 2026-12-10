import { z } from "astro/zod";
import { ZPublishStatus, ZDefaultContentData } from "./settings";
import { optionalFromNull } from "@/_lib/removeNulls";
import { ZRegion, ZTag } from "./tags";
export const ZTrip = ZDefaultContentData.extend({
  emoji: z.string().default("🗺️"),
  tagline: optionalFromNull(z.string().optional()),
  description: optionalFromNull(z.string().optional()),
  year: optionalFromNull(z.number().gt(1000).optional()),
  start_date: optionalFromNull(z.string().optional()),
  end_date: optionalFromNull(z.string().optional()),
  status: ZPublishStatus,
  published_at: optionalFromNull(z.string().optional()),
  regions: z.array(ZRegion).default([]),
  tags: z.array(ZTag).default([]),
  color: z.string().default("#ffffff"),
  featured_image_url: optionalFromNull(z.string().optional())
})

export type TTrip = z.infer<typeof ZTrip>
