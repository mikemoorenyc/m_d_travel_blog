import { z } from "astro/zod";
import { ZDefaultContentData } from "./settings";


export const ZRegion = ZDefaultContentData.extend({
  description: z.string().nullish(),
  geolocation: z.object({
    latitude: z.number(),
    longitude:z.number()
  }).nullish()
});
export type TRegion = z.infer<typeof ZRegion>

export const ZTag = ZDefaultContentData.extend({

})
export type TTag = z.infer<typeof ZTag>
