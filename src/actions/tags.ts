import { defineAction, type ActionAPIContext } from "astro:actions";
import { ActionError } from "astro:actions";
import { MainSettings, type TMainSettings } from "@/schema/settings";
import { pool } from "@/utils/db";
import { ZRegion, ZTag, type TRegion, type TTag } from "@/schema/tags";
import { z } from "astro/zod";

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
    return tags;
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
  getAllRegions:defineAction({handler:getAllRegions})
}
