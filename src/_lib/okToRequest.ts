import { ActionError } from "astro:actions"
import { auth } from "@/utils/auth"
export default async function (request: Request,envs:string[]=[]): Promise<{ success?: true, error?: ActionError }>  {
  if (envs.filter(v => !v).length > 0 ) {
    return {error:new ActionError({code:"INTERNAL_SERVER_ERROR",message:"env variables undefined: "+envs.join(", ")})}
  }
  if (!await auth.api.getSession({ headers: request.headers })) {
    return {error:new ActionError({code:"UNAUTHORIZED",message:"Not logged in"})}
  }
  return {success:true}
}
