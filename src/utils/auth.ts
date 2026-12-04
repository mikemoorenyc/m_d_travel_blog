import { betterAuth, APIError} from "better-auth";
import { Pool } from "pg"; // or: import { Pool } from "@neondatabase/serverless";
let allowed: string = (import.meta.env.ALLOWED_EMAIL_ADDRESSES || "").toLowerCase().split(",");
export const auth = betterAuth({
  database: new Pool({
    connectionString: process.env.POSTGRES_URL ?? import.meta.env.POSTGRES_URL,
  }),
  baseURL:import.meta.env.BETTER_AUTH_URL,
  emailAndPassword: { enabled: true },
  session: {
    cookieCache: {
      enabled:true
    }
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          if (!allowed.includes(user.email.toLowerCase())) {
            throw new APIError("FORBIDDEN",{message:"email not allowed"})
          }

          return { data: user };
        }
      }
    }
  }
  // socialProviders: { github: { clientId: "...", clientSecret: "..." } },
});

function asdf() {
  auth.api.signUpEmail({
    body: {
      name: 'kuh',
      email: "tigerhollow@ll.ll",
      password:'jhgfjhgfjh'
  }})
}
