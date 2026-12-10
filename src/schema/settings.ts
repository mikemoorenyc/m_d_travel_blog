import { z } from "astro/zod";
import defaults from "./defaults";
export const MainSettings = z.object({
    siteEmoji: z.string().default(defaults.mainSettings.emoji),
  siteTitle: z.string().default(defaults.mainSettings.title),
  siteTagline: z.string().default(defaults.mainSettings.siteTagline),
  siteDescription: z.string().default(defaults.mainSettings.siteDescription),
})
export type TMainSettings = z.infer<typeof MainSettings>;
export const ZPublishStatus = z.enum(["draft", "published", "trashed"]).default("draft")
export const ZDefaultContentData = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  created_at: z.coerce.date(),
  updated_at:z.coerce.date(),
})
export type TDefaultContentData = z.infer<typeof ZDefaultContentData>
export type TPublishStatus = z.infer<typeof ZPublishStatus>
