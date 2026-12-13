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
- Document only what the released FerroSchem and FerroWave do, and check every key, menu,
  command and option against the ferroschem source before you write it down.
- FerroLayout is not part of the first release: leave layout, DRC, LVS and extraction out.
- Write for people who use the app: plain words, short steps, one idea per paragraph.

## Speed and access
- Nothing loads from another host: no web fonts, analytics or embeds.
- Images need alt text; decorative ones have empty alt text.
