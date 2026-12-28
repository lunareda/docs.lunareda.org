// SPDX-License-Identifier: GPL-3.0-or-later
import { defineRouteMiddleware } from "@astrojs/starlight/route-data";
import { isSoon } from "./coming-soon";

// The front page's web app button says "coming soon" until the first release, and leads to the
// web app page in the docs instead (see src/coming-soon.ts).
export const onRequest = defineRouteMiddleware((context) => {
  const actions = context.locals.starlightRoute.entry.data.hero?.actions;
  for (const action of actions ?? []) {
    if (isSoon(action.link)) {
      action.text = "Web app coming soon";
      action.link = "/install/web/";
    }
  }
});
