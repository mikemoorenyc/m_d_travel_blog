import { z } from "astro/zod";
import { defaultSettings } from "./defaults";
export const MainSettings = z.object({
    siteEmoji: z.string().default(defaultSettings.mainSettings.emoji),
  siteTitle: z.string().default(defaultSettings.mainSettings.title),
  siteTagline: z.string().default(defaultSettings.mainSettings.siteTagline),
  siteDescription: z.string().default(defaultSettings.mainSettings.siteDescription),
})
export type TMainSettings = z.infer<typeof MainSettings>;
