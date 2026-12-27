import { ActionError } from "astro:actions";
export default async function (): Promise<{
  success?: true | undefined,
  error?:ActionError|undefined
}> {
  const deployHook = import.meta.env.DEPLOY_HOOK
    if(deployHook) {
      try {
        const rebuild = await fetch(deployHook);
        return {success:true}
      } catch (err) {
        return {
          error:new ActionError({
            code: "INTERNAL_SERVER_ERROR",
           message:"Couldn't redeploy"+String(err)
          })
        }
      }
    } else {
      return {success:true}
    }
}
