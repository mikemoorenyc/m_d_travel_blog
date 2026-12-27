import { ZTrip, type TTrip } from "@/_schema/trips";
import { z } from "astro/zod";
import { ActionError, defineAction, type ActionAPIContext } from "astro:actions";
import { pool,withTransaction } from "@/utils/db";
import { getAllSlugsDefault } from "./settings";
import buildInsert from "@/_lib/buildInsert";
import { auth } from "@/utils/auth";
import deployBuild from "@/_lib/deployBuild";
import buildUpdate from "@/_lib/buildUpdate";
import { postTagsInsert } from "./posts";
import type { PoolClient } from "pg";
const getAllTrips = async (): Promise<TTrip[]> => {
  try {
    const { rows } = await pool.query(`SELECT * FROM posts where type='trip' ORDER BY title ASC`);
    return z.array(ZTrip).parse(rows);
  } catch (error) {
    throw new ActionError({code:"INTERNAL_SERVER_ERROR",message:"Couldn't pull trips "+String(error)})
  }
}
const getAllSlugs = async (): Promise<{ id: string, slug: string }[]> => {
  try {
    return await getAllSlugsDefault("trip");
  } catch (err) {
    if (err instanceof ActionError) {
      throw err;
    }
    throw new ActionError({code:"INTERNAL_SERVER_ERROR","message":"Couldn't get tags:"+String(err)})
  }
}

const getTrip = async (id: string): Promise<TTrip|false> => {

  try {
    let tripReturn: Partial<TTrip> = {};
    await withTransaction(async (client:PoolClient) => {
      const { rows } = await client.query(`SELECT * FROM posts  WHERE id='${id}'`)
      if (!rows.length) {
        throw new Error("No trip returned")
      }
      tripReturn = ZTrip.parse(rows[0]);
      const allTags = await client.query(`SELECT * FROM post_tags where post_id=$1 ORDER BY position ASC`, [id]);
      const tagsParsed = z.array(z.object({ position: z.number(), tag_id: z.string(), type: z.string() })).parse(allTags.rows);
      tripReturn.tags = tagsParsed.filter(t => t.type == "tag").map(t => t.tag_id);
      tripReturn.regions = tagsParsed.filter(t => t.type == "region").map(t => t.tag_id);


    })

    return ZTrip.parse(tripReturn);



    //return ZTrip.parse(rows[0]);
  } catch (error) {
    throw new ActionError({code:"INTERNAL_SERVER_ERROR",message:"Couldn't get trip "+String(error)})
  }
}
const createTrip = async (trip: TTrip, context: ActionAPIContext): Promise<TTrip> => {

  const TRIP_COLUMNS = ZTrip.extend({type:"trip"}).omit({ id: true, regions: true, tags: true,created_at:true,updated_at:true }).keyof().options;
  const { text, values } = buildInsert("posts", {...trip,...{type:"trip"}}, TRIP_COLUMNS)
  const isAuthed = await auth.api.getSession({ headers: context.request.headers })
  if (!isAuthed) {
    throw new ActionError({code:"UNAUTHORIZED",message:"Not logged in"})
  }

  try {
    const tt={id:""}

    //const { rows } = await pool.query(text, values)
    //
    await withTransaction(async (client:PoolClient) => {
      //UPDATE TRIP
      let savedTrip = await client.query(text, values);
       tt.id = z.object({ id: z.string() }).parse(savedTrip.rows[0]).id;
      //DELETE ALL TAGS
      await client.query(`DELETE from post_tags WHERE post_id=$1`, [tt.id])
      //Add Tags
      if (trip.tags.length > 0) {
        let {query,values} = postTagsInsert(trip.tags,"tag",tt.id)
        await client.query(query, values);
      }
      if (trip.regions.length > 0) {
        let {query,values} = postTagsInsert(trip.regions,"region",tt.id)
        await client.query(query, values);
      }

    })

   // const returnTrip = ZTrip.parse(rows[0]);
    const { success, error } = await deployBuild();
    if (error) {
      throw error
    }
    const t = await getTrip(tt.id);
    return ZTrip.parse(t);

  } catch (err) {
    throw new ActionError({code:"INTERNAL_SERVER_ERROR",message:String(err)})
  }

}



const updateTrip = async (trip: TTrip, context: ActionAPIContext) => {
  const UPDATE_COLUMNS = ZTrip.omit({ id: true, created_at: true,regions:true,tags:true }).keyof().options;
  const updateValues = { ...trip, ...{ updated_at: new Date().toISOString() } };

  if (!updateValues.featured_image_id) {

  }
  const { text, values } = buildUpdate("posts", trip.id, updateValues, UPDATE_COLUMNS);
  const isAuthed = await auth.api.getSession({ headers: context.request.headers })
  if (!isAuthed) {
    throw new ActionError({code:"UNAUTHORIZED",message:"Not logged in"})
  }

  try {
    let rows: any[];
   //const { rows } = await pool.query(text, values)
    //const returnTrip = ZTrip.parse(rows[0]);
   // const updatedTags = await updatePostTags(trip.id, "trips", "tags", trip.tags)
   // const updatedRegions = await updatePostTags(trip.id,"trips","regions",trip.regions)

    await withTransaction(async (client:PoolClient) => {
      //UPDATE TRIP
      await client.query(text, values)
      //DELETE ALL TAGS
      await client.query(`DELETE from post_tags WHERE post_id=$1`, [trip.id])
      //Add Tags
      if (trip.tags.length > 0) {
        let {query,values} = postTagsInsert(trip.tags,"tag",trip.id)
        await client.query(query, values);
      }
      if (trip.regions.length > 0) {
        let {query,values} = postTagsInsert(trip.regions,"region",trip.id)
        await client.query(query, values);
      }

    })
    const { success, error } = await deployBuild();
    if (error) {
      throw error
    }

    return await getTrip(trip.id)
  } catch (err) {
    if (err instanceof ActionError) throw err;
    throw new ActionError({code:"INTERNAL_SERVER_ERROR",message:String(err)})
  }
}


export const trips = {
  getAllTrips: defineAction({ handler: getAllTrips }),
  getAllSlugs: defineAction({handler:getAllSlugs}),
  getTrip: defineAction({ handler: getTrip, input: z.string() }),
  createTrip: defineAction({ handler: createTrip, input: ZTrip }),
  updateTrip: defineAction({handler:updateTrip,input:ZTrip})
}
