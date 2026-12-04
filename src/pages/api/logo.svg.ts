import type { APIRoute } from 'astro';
import {actions} from "astro:actions"
export const GET: APIRoute = async (context) => {
  const { data, error } = await context.callAction(actions.settings.getMainSettings, "");
  if (error) {
    return new Response("",{
      status:404
    })
  }
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
      <text xmlns="http://www.w3.org/2000/svg" fill="red" font-size="150" y="150" x="5">${data.siteEmoji}</text>
    </svg>
  `;

  return new Response(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
    },
  });
};
