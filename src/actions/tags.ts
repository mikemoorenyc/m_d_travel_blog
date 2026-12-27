import { defineAction, type ActionAPIContext } from "astro:actions";
import { ActionError } from "astro:actions";
import { MainSettings, type TMainSettings } from "@/_schema/settings";
import { pool } from "@/utils/db";
import { ZRegion, ZTag, type TRegion, type TTag } from "@/_schema/tags";
import { z } from "astro/zod";
import { withTransaction } from "@/utils/db";
import type { PoolClient } from "pg";
import okToRequest from "@/_lib/okToRequest";
import type { TTrip } from "@/_schema/trips";
import { slugmaker } from "@/_lib/generateSlug";

type TCreateTagReturn =
  | { error: ActionError, data?: never }
  | {
    data: TTag|TRegion
    error?:never
  }
const ZTagInsert = z.object({
  type: z.enum(["tag", "region"]),
  title: z.string(),
  slug: z.string(),
  description: z.string().nullable().default(null),
  geolocation: z.object({ latitude: z.number, longitude: z.number() }).nullable().default(null),
  position:z.number().default(0)
})
const createTagsBulk = async (tags: string[],context:ActionAPIContext): Promise<TTag[]> => {
  const { success, error } = await okToRequest(context.request);
  if (error) {
    throw error;
  }
  let returnValue;
  const values: string[] = [];
  tags.forEach((t) => {
    //title
    values.push(t);
    //slug
    values.push(slugmaker(t))
    //type
    values.push("tag")
  })
  const returnVal:any[]=[]
  const placeHolder = tags.map((_, i) => `($${i * 3 + 1}, $${i * 3 + 2}, $${i * 3 + 3})`).join(', ');
  try {
    await withTransaction(async (client: PoolClient) => {
      let returnValue = await client.query(`INSERT INTO tags (title,slug,type)
        VALUES ${placeHolder}
        RETURNING *
        `, values);
      returnValue.rows.forEach(r => {returnVal.push(r)})

    })
    return z.array(ZTag).parse(returnVal)
  } catch (err) {
    throw new ActionError({ code:"INTERNAL_SERVER_ERROR",message:String(err)})
  }

}
const createTag = async ({ tag,type }:{tag:TTag|TRegion,type:"region"|"tag"},context:ActionAPIContext): Promise<TTag|TRegion> => {
  const { success, error } = await okToRequest(context.request);
  if (error) {
    throw error;
  }
  let values: any[] = [type, tag.title, tag.slug]
  let inserts = ["type","title","slug"]
  if ("geolocation" in tag) {
    values = [...values, ...[tag.geolocation, tag.position, tag.description]]
    inserts = [...inserts, ...["geolocation","position","description"]]
  }

  try {
    const { rows } = await pool.query(`
    INSERT INTO tags (${inserts.join(",")})
    VALUES ($1, $2, $3)
    RETURNING *
      `, values);
    if (type == "tag") {
      return ZTag.parse(rows[0]);
    } else {
      return ZRegion.parse(rows[0])
    }

  } catch (err) {
    throw new ActionError({code:"INTERNAL_SERVER_ERROR",message:String(err)})
  }
}


const getAllTagDefault = async (type:"region"|"tag"): Promise<TTag[]|TRegion[]> => {
  if (import.meta.env.DEV) {
    //return MainSettings.parse({});
  }
  try {
    const { rows } = await pool.query(`SELECT * FROM tags where type='${type}'`);


    if (type == "region") {
      return z.array(ZRegion).parse(rows);
    } else {
      return z.array(ZTag).parse(rows);
    }


  } catch (error) {
    throw new ActionError({
      code: "INTERNAL_SERVER_ERROR",
      message: "Couldn't get info from db " + String(error)
    })
  }
}

const getAllTags = async () : Promise<TTag[]> => {
  try {
    const tags = await getAllTagDefault("tag");
    return tags;
  } catch (error) {
    if (error instanceof ActionError) {
      throw error
    } else {
      throw new ActionError({code:"INTERNAL_SERVER_ERROR",message:String(error)})
    }
  }
}
const getAllRegions = async () : Promise<TRegion[]> => {
  try {
    const tags = await getAllTagDefault("region");
    return z.array(ZRegion).parse(tags);
  } catch (error) {
    if (error instanceof ActionError) {
      throw error
    } else {
      throw new ActionError({code:"INTERNAL_SERVER_ERROR",message:String(error)})
    }
  }
}

export const tags = {
  getAllTags: defineAction({ handler: getAllTags }),
  getAllRegions: defineAction({ handler: getAllRegions }),
  createTagsBulk:defineAction({handler:createTagsBulk,input:z.array(z.string())})
}
