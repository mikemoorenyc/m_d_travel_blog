import { S as ActionError, t as defineAction } from "./server_Deji5V8Z.mjs";
import "./_astro_actions_CMPPZXck.mjs";
import "./auth_fsRS3n-C.mjs";
import pg from "pg";
import * as mod from "zod/v4";
// src/actions/auth/index.ts
mod.object({
	email: mod.email(),
	name: mod.string(),
	password: mod.string()
});
var auth = {};
// src/schema/defaults.ts
var defaults_default = { mainSettings: {
	title: "Travel Blog Site",
	emoji: "💏"
} };
// src/schema/settings.ts
var MainSettings = mod.object({
	siteEmoji: mod.string().default(defaults_default.mainSettings.emoji),
	siteTitle: mod.string().default(defaults_default.mainSettings.title),
	siteTagline: mod.string().optional(),
	siteDescription: mod.string().optional()
});
// src/utils/db.ts
var pool = new pg.Pool({ connectionString: "postgresql://neondb_owner:npg_9CnLiOWY2Xfq@ep-long-darkness-bbcrwv0o-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require" });
// src/actions/settings.ts
var getMainSettings = async () => {
	try {
		const { rows } = await pool.query(`SELECT * FROM settings`);
		let settingsData = {};
		rows.forEach((r) => {
			settingsData[r.key] = r.value;
		});
		return MainSettings.parse(settingsData);
	} catch (error) {
		throw new ActionError({
			code: "INTERNAL_SERVER_ERROR",
			message: "Couldn't get info from db"
		});
	}
};
// src/actions/index.ts
var server = {
	auth,
	settings: { getMainSettings: defineAction({ handler: getMainSettings }) }
};
export { server };
