// SPDX-License-Identifier: GPL-3.0-or-later
// Until the first release is out, links to the LunarSchem downloads and the web app show
// "(coming soon)" in place of a link (src/middleware.ts, src/routeData.ts). Set RELEASED to true
// when release build 1 is published.
export const RELEASED = false;

const SOON = [
  "https://github.com/lunareda/lunarschem/releases/latest",
  "https://schem.lunareda.org",
  "https://schem.lunareda.org/",
];

export const isSoon = (href: string): boolean => !RELEASED && SOON.includes(href);

// A link to one of the addresses above keeps its words, without the link, followed by
// "(coming soon)".
export function markComingSoon(html: string): string {
  if (RELEASED) return html;
  return html.replace(/<a\b[^>]*\bhref="([^"]*)"[^>]*>(.*?)<\/a>/gs, (link, href: string, words: string) =>
    isSoon(href) ? `${words} (coming soon)` : link,
  );
}
