import type { APIRoute } from 'astro';
import _formatter from './_formatter';
import {type GetStaticPaths } from 'astro';
import faviconSizes from '@/assets/faviconSizes';

export const GET: APIRoute = async (context) => {
  if (!context.params.size) {
    throw new Error("size not defined");
  }
  return _formatter(context,parseInt(context.params.size))
};


export function getStaticPaths() {
  return faviconSizes.map(s => {
    return {
      params: {size:s.toString()}
    }
  });
}
