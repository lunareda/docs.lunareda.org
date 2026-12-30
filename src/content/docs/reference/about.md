---
title: Licences and privacy
description: LunarSchem's licence, the third-party software it includes, what it sends over the internet, and where to report problems.
---

## Home > About

**Home > About** in the app shows the version, the copyright, the licence's no-warranty notice and
links to the documentation, the website, the source and the issue tracker. Three sections fold open below:

- **Licence:** the full text of the GNU General Public License.
- **Third-Party Software:** every library and bundled file that ships with LunarSchem, each with its
  licence text.
- **Privacy:** what LunarSchem sends and keeps, as below.

## Licence

LunarSchem is free software under the **GNU General Public License, version 3 or later**
(GPL-3.0-or-later). You may use it for any purpose, study and change its source, and share it,
changed or not, under the same licence. It comes with no warranty.

The source is at [github.com/lunareda/lunarschem](https://github.com/lunareda/lunarschem). The
`LICENSE`, `NOTICE` and `ATTRIBUTION.md` files there list the licence and the work LunarSchem builds
on. LunarSchem reads and writes xschem's file formats; it is not affiliated with the xschem project.

LunarSchem's downloads include other open-source software under its own licences, such as ngspice
(BSD-3-Clause) in some downloads. The SkyWater 130 nm core pack you can download from the app is
under the Apache-2.0 licence.

The LunarEDA, LunarSchem, LunarWave and LunarLayout names and logos are not covered by the software
licence.

## Privacy

LunarSchem does not collect personal data. It has no accounts, no analytics, no crash reporting and
no advertising, and it sends nothing about you or your designs to the LunarSchem project.

**What stays on your device.** Your schematics, symbols, libraries, simulation results, settings and
undo history stay on your device: in your files and the app's settings folder on the desktop, and in
the browser's storage on your device for the web app. AI service keys are kept in the system
keychain by the desktop app; the web app keeps them in memory only, until the page is closed.

**When LunarSchem connects to the internet:**

- **Update check (desktop app).** Once a day the app downloads a small list of the newest release
  from the releases page, which sees your network address and the app version. Turn it off in
  **Preferences > Updates**. An update is downloaded only when you click to.
- **Downloads you start.** The SkyWater 130 nm library pack, model files a design refers to (after
  you approve each address), and AI models come from the address shown before the download.
- **AI features, when you set them up.** When you use the assistant, your messages and the parts of
  the design it reads go to the AI service you chose, under that service's own privacy terms.
  Models running on your own computer keep everything on it. With **Show AI features** turned off,
  nothing is sent.
- **The web app** is loaded from `schem.lunareda.org`, whose host may log the visit.

Links in the app, such as release notes, open in your web browser.

## Report a problem

Open an issue at [github.com/lunareda/lunarschem/issues](https://github.com/lunareda/lunarschem/issues).
Include your system, how you installed LunarSchem, the version from **Home > About**, and the
output of `lunarschem-cli doctor` when a tool is involved. For a security problem, follow
`SECURITY.md` in the repository instead of opening a public issue.

These docs cover the released tools. Planned work and milestones live in the
[LunarEDA 2027–2028 roadmap](https://github.com/lunareda/.github/blob/main/ROADMAP.md).

These docs have their own licences: the text and pictures are under Creative Commons Attribution
4.0, and the code that builds the site under GPL-3.0-or-later.
