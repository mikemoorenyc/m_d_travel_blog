import { z } from "astro/zod";
import { ZDefaultBaseData } from "./base";


export const ZRegion = ZDefaultBaseData.extend({
  description: z.string().nullable().default(null),
  geolocation: z.object({
    latitude: z.number(),
    longitude:z.number()
  }).nullable().default(null),
  position:z.number().default(0)
});
export type TRegion = z.infer<typeof ZRegion>

export const ZTag = ZDefaultBaseData.extend({

})
export type TTag = z.infer<typeof ZTag>
