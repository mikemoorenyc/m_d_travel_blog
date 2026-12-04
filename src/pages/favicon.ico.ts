import { ImageResponse } from "takumi-js/response";
import { googleFonts } from "takumi-js/helpers";
import type { APIRoute } from 'astro';
import { actions } from "astro:actions";
export const GET: APIRoute = async (context) => {
  await googleFonts([
    {
      name: "Noto Color Emoji",
      weight: [400],
      style:"normal"
    }
  ]);
  const { data, error } = await context.callAction(actions.settings.getMainSettings, "");
  if (error) {
    return new Response("",{
      status:404
    })
  }
  const svg = `<div style="width:48px; height:48px; display:flex; align-items:center; justify-content:center; font-size:42px">
      <span>${data.siteEmoji}</span>
    </div>
  `;

  return new ImageResponse(svg, { width: 48, height: 48,format:"ico" ,fonts: googleFonts({ families: ["Noto Emoji"], text: data.siteEmoji }),});
};
