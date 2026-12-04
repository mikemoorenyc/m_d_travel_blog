import type { APIRoute } from 'astro';
import _formatter from './_formatter';

export const GET: APIRoute = async (context) => {
  return _formatter(context,180)
};
