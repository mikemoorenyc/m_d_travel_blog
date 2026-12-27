import { v2 as cloudinary, type UploadApiOptions } from "cloudinary";
import { ActionError, defineAction, type ActionAPIContext } from 'astro:actions';
import { z } from 'astro/zod';

import { withTransaction } from "@/utils/db";
import type { PoolClient } from "pg";
import okToRequest from "@/_lib/okToRequest";

const cloud_name = import.meta.env.PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key = import.meta.env.PUBLIC_CLOUDINARY_API_KEY,
  api_secret = import.meta.env.CLOUDINARY_API_SECRET
const badEnv = !cloud_name || !api_key || !api_secret;
const configVals = { cloud_name, api_key, api_secret };

const envs = [cloud_name,api_key,api_secret]

const SignatureInput = z.object({
  public_id: z.string(),
//  overwrite: z.boolean().optional().default(true),
//  public: z.boolean().optional().default(true),

})
type TSignatureInput = z.infer<typeof SignatureInput>



const MediaLibraryItem = z.object({

  public_id: z.string(),
  url:z.string()
})
type TMediaLibraryItem = z.infer<typeof MediaLibraryItem>

const MediaLibraryConfig = z.object(
  {
    post_id: z.string(),
    post_type: z.enum(["post", "page", "trip"]),
    type: z.enum(["featured_image", "content"]),
    items:z.array(MediaLibraryItem)
  }
)
type TMediaLibraryConfig = z.infer<typeof MediaLibraryConfig>

const updateMediaLibrary = async (mediaLibraryConfig: TMediaLibraryConfig, context: ActionAPIContext) => {
  const {post_id,post_type,type,items} = mediaLibraryConfig
  let { success, error } = await okToRequest(context.request);

  const values = items.flatMap(i => [type, post_type, post_id, i.public_id, i.url]);
  const placeHolder = items.map((_, i) => `($${i*4 + 1}, $${i*4 + 2}, $${i*4+3}, $${i*4+4})`).join(', ');

  if (error) {
    throw error;
  }
  try {
    await withTransaction(async (client: PoolClient) => {
      //Delete all the other ones
      await client.query(`DELETE from media_library where post_id=$1 AND post_type=$2 AND type=$3`, [post_id,post_type,type])
      if (items.length > 0) {
      //  await client.query(format('INSERT INTO media_library (type, post_type, post_id,public_id,url) VALUES %L', values),[])
      }
    })
  } catch (err) {
    throw new ActionError({code:"INTERNAL_SERVER_ERROR",message:String(err)})
  }

}

const generateSignature = async (values: TSignatureInput,context:ActionAPIContext): Promise<UploadApiOptions & { signature: string, timestamp: number, api_key: string, cloud_name: string }> => {
  let { success, error } = await okToRequest(context.request,envs);
  if (error) {
    throw error;
  }
  const timestamp = Math.floor(Date.now() / 1000);
  const signParams= {...values,...{timestamp}};
//  if(values?.public_id) signParams.overwrite = true;

  try {
    cloudinary.config({cloud_name,api_key,api_secret});

    const signature = cloudinary.utils.api_sign_request(signParams,api_secret);

    return {
      ...signParams,
      ...{cloud_name,api_key,signature}
    }
  }catch(err) {
    console.log(err);
    throw new ActionError({code:"BAD_REQUEST",message:"Couldn generate sig"})
  }
}


export const media = {
  generateSignature: defineAction({
    handler: generateSignature,
    input:SignatureInput
  })
}
