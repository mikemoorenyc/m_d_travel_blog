import okToRequest from "@/_lib/okToRequest";
import type { TPostTypes } from "@/_schema/defaults";
import type { TTrip } from "@/_schema/trips";
import { ActionError, type ActionAPIContext } from "astro:actions";
import { withTransaction } from "@/utils/db";
import type { PoolClient } from "pg";
import { ZTrip } from "@/_schema/trips";
import buildInsert from "@/_lib/buildInsert";
import buildUpdate from "@/_lib/buildUpdate";

type TPostPackage = TTrip;
type TReturnValue = {
  error: ActionError,
  data:never
} | {
  error: never,
  data: TTrip
}
/*
export const updatePost = async (postPackage:TPostPackage,type:TPostTypes,context:ActionAPIContext,newPost:boolean=false) => {
  const { success, error } = await okToRequest(context.request);
  if (error) return { error };
  const validator= [
    {id:"trip",z:ZTrip}
  ].find(v => v.id == type)?.z;
  if (!validator) {
    throw new ActionError({ code:"INTERNAL_SERVER_ERROR",message:"No validator"})
  }

  const COLUMNS = validator.extend({ type:type }).omit({ id: true, regions: true, tags: true, created_at: true } ).keyof().options;
  const data = {...postPackage,...{updated_at:new Date().toISOString()}}
  let{text,values} = newPost? buildInsert("posts", data, COLUMNS):buildUpdate("posts", postPackage.id, data, COLUMNS)

}
*/
export const postTagsInsert = (tags: string[], type: "tag" | "region",post_id:string) => {
  const values = tags.flatMap((t, i) => [post_id, type, t, (type == "region" ? i : 0)]);
  const placeHolders = tags.map((_, i) => `($${i * 4 + 1}, $${i * 4 + 2}, $${i * 4 + 3},$${i * 4 + 4})`).join(",");
  const query = `
    INSERT into post_tags (post_id,type,tag_id,position)
    VALUES ${placeHolders}
    RETURNING *
    `

  return {values,query}
}
