import { z } from "astro/zod";
import defaults from "./defaults";
export const MainSettings = z.object({
    siteEmoji: z.string().default(defaults.mainSettings.emoji),
  siteTitle: z.string().default(defaults.mainSettings.title),
  siteTagline: z.string().default(defaults.mainSettings.siteTagline),
  siteDescription: z.string().default(defaults.mainSettings.siteDescription),
})
export type TMainSettings = z.infer<typeof MainSettings>;
