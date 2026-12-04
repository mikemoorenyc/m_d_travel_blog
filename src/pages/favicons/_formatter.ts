import { ImageResponse } from "takumi-js/response";
import { googleFonts } from "takumi-js/helpers";
import type { APIRoute ,APIContext} from 'astro';
import { actions } from "astro:actions";



export default async function (context:APIContext,size: number,) {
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
  const svg = `<div style="background:white;width:${size}px; height:${size}px; display:flex; align-items:center; justify-content:center; font-size:${Math.floor(size*.85)}px">
      <span>${data.siteEmoji}</span>
    </div>
  `;

  return new ImageResponse(svg, { width: size, height: size,format:"png" ,fonts: googleFonts({ families: ["Noto Emoji"], text: data.siteEmoji }),});
}
