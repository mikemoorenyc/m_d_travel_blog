import { defineAction, type ActionAPIContext } from "astro:actions";
import {z} from "astro/zod"
import { ActionError } from "astro:actions";
import { MainSettings, type TMainSettings } from "@/_schema/settings";
import { pool } from "@/utils/db";

export const getMainSettings = async (): Promise<TMainSettings> => {
  if (import.meta.env.DEV) {
    //return MainSettings.parse({});
  }
  try {
    const {rows} = await pool.query(`SELECT * FROM settings`);
    let settingsData: Partial<TMainSettings> = {};
    rows.forEach(r => {
      settingsData[r.key as keyof TMainSettings] = r.value
    })

    return MainSettings.parse(settingsData);
  } catch (error) {
    throw new ActionError({
      code: "INTERNAL_SERVER_ERROR",
      message:"Couldn't get info from db"
    })
  }
}

const updateMainSettings = async (data: TMainSettings): Promise<TMainSettings> => {
  const updater = async (key: keyof TMainSettings, value: string) => {
    await pool.query(
        `INSERT INTO settings (key, value)
         VALUES ($1, $2::jsonb)
         ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`,
        [key, JSON.stringify(value)]
      );
  }

  const keys = ["siteDescription", "siteTagline", "siteEmoji", "siteTitle"] as const;
  for (const k of keys) {
    await updater(k, data[k]);
  }
  try {
    const updated = await getMainSettings();
    return MainSettings.parse(updated);
  } catch (err) {
    throw err;
  }



}

export const getAllSlugsDefault = async (type: string): Promise<{ slug: string, id: string }[]> => {
  try {
    const { rows } = await pool.query(`SELECT slug,id FROM posts WHERE type='${type}'`);
    let r = z.array(z.object({
      slug: z.string(),
      id:z.string()
    })).parse(rows);
    return r;
  } catch (error) {
    throw new ActionError({code:"INTERNAL_SERVER_ERROR",message:"Couldn't pull trip slugs "+String(error)})
  }
}

export const settings = {
  getMainSettings: defineAction({
    handler:getMainSettings
  }),
  updateMainSettings: defineAction({
    handler: updateMainSettings,
    input:MainSettings
  })
}
