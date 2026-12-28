// SPDX-License-Identifier: GPL-3.0-or-later
import { defineMiddleware } from "astro:middleware";
import { RELEASED, markComingSoon } from "./coming-soon";

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  if (RELEASED || !response.headers.get("content-type")?.includes("text/html")) return response;
  const html = markComingSoon(await response.text());
  return new Response(html, { status: response.status, headers: response.headers });
});
