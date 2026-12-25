# Working on this repository

Rules for anyone, person or agent, who changes these docs.

## Commits
- Group related changes into one meaningful commit; no minor commits.
- Every commit carries both co-author lines:
  `Co-authored-by: lokesh31415 <47353267+lokesh31415@users.noreply.github.com>` and the line of the
  agent that wrote it.
- Run `npm run check` before every commit and never commit anything that fails it.

## Content
- Never name a commercial or closed-source product. Describe the feature instead. Open-source
  tools FerroSchem works with (xschem, ngspice, OpenVAF) are fine.
- Document only what the released FerroSchem and FerroSignal do, and check every key, menu,
  command and option against the ferroschem source before you write it down.
- FerroSchem's Layout panel is built on FerroLayout's viewer; document what that panel does. A
  standalone FerroLayout release and a layout editor are not part of the first release: say only
  that they are planned. DRC, LVS and extraction are part of FerroSchem; document what it does
  today.
- Never name web browsers or AI companies and products. Say "your browser's install option" and
  "a local model runner" instead.
- xschem: say only that FerroSchem is not affiliated with the xschem project. Do not name people.
- Write for people who use the app: plain words, short steps, one idea per paragraph.

## Speed and access
- Nothing loads from another host: no analytics or embeds. Inter is the only web font, served from
  this site.
- Images need alt text; decorative ones have empty alt text.
