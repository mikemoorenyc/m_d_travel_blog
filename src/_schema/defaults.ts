import { z } from "astro/zod"
import { ZTag, ZRegion } from "./tags"
import { ZDefaultBaseData } from "./base"
import { optionalFromNull } from "@/_lib/removeNulls"
export const defaultSettings = {
  mainSettings: {
    title: "Travel Blog Site",
    emoji: "💏",
    siteTagline: "",
    siteDescription:""
  }
}
export type TPostTypes = "post" | "trip" | "page";
export type TDefaultBaseData = z.infer<typeof ZDefaultBaseData>;
export const ZPublishStatus = z.enum(["draft", "published", "trashed","autosave"]).default("draft")
export const ZDefaultContentData = ZDefaultBaseData.extend({
  content:z.string().nullable().default(null),
  published_at: z.coerce.date().nullable().default(null),
  featured_image_url: z.url().nullable().default(null),
  featured_image_id: z.string().nullable().default(null),
  regions: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  status: ZPublishStatus,
})
export type TDefaultContentData = z.infer<typeof ZDefaultContentData>
export type TPublishStatus = z.infer<typeof ZPublishStatus>
