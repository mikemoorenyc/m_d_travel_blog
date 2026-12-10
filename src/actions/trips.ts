import { ZTrip, type TTrip } from "@/schema/trips";
import { z } from "astro/zod";
import { ActionError, defineAction, type ActionAPIContext } from "astro:actions";
import { pool } from "@/utils/db";
import { getAllSlugsDefault } from "./settings";
import buildInsert from "@/_lib/buildInsert";
import { auth } from "@/utils/auth";
const getAllTrips = async (): Promise<TTrip[]> => {
  try {
    const { rows } = await pool.query(`SELECT * FROM trips`);
    return z.array(ZTrip).parse(rows);
  } catch (error) {
    throw new ActionError({code:"INTERNAL_SERVER_ERROR",message:"Couldn't pull trips "+String(error)})
  }
}
const getAllSlugs = async (): Promise<{ id: string, slug: string }[]> => {
  try {
    return await getAllSlugsDefault("trips");
  } catch (err) {
    if (err instanceof ActionError) {
      throw err;
    }
    throw new ActionError({code:"INTERNAL_SERVER_ERROR","message":"Couldn't get tags:"+String(err)})
  }
}

const getTrip = async (id: string): Promise<TTrip|false> => {
  try {
    const { rows } = await pool.query(`SELECT * FROM trips WHERE id='${id}'`)
    if (rows.length < 1) {
      return false;
    }
    return ZTrip.parse(rows[0]);
  } catch (error) {
    throw new ActionError({code:"INTERNAL_SERVER_ERROR",message:"Couldn't get trip "+String(error)})
  }
}
const createTrip = async (trip: TTrip,context:ActionAPIContext): Promise<TTrip> => {
  const TRIP_COLUMNS = ZTrip.omit({ id: true, regions: true, tags: true,created_at:true,updated_at:true }).keyof().options;
  const { text, values } = buildInsert("trips", trip, TRIP_COLUMNS)
  const isAuthed = await auth.api.getSession({ headers: context.request.headers })
  if (!isAuthed) {
    throw new ActionError({code:"UNAUTHORIZED",message:"Not logged in"})
  }
  try {
    const { rows } = await pool.query(text, values)
    console.log(rows[0])
    return ZTrip.parse(rows[0]);
  } catch (err) {
    throw new ActionError({code:"INTERNAL_SERVER_ERROR",message:String(err)})
  }

}


export const trips = {
  getAllTrips: defineAction({ handler: getAllTrips }),
  getAllSlugs: defineAction({handler:getAllSlugs}),
  getTrip: defineAction({ handler: getTrip, input: z.string() }),
  createTrip:defineAction({handler:createTrip,input:ZTrip})
}
