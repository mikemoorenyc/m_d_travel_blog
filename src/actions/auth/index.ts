import { defineAction, type ActionAPIContext } from "astro:actions";
import { z } from "astro/zod";
import { auth as serverAuth } from "@/utils/auth";
import { ActionError } from "astro:actions";

const SignUpData = z.object({
  email: z.email(),
  name: z.string(),
  password:z.string()
})
type TSignUpData = z.infer<typeof SignUpData>


export const auth = {


}
