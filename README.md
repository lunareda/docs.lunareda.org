# docs.ferroeda.org

The user docs for FerroSchem and FerroWave, built with [Astro](https://astro.build/) and
[Starlight](https://starlight.astro.build/). The main site is in
[ferro-eda/ferroeda.org](https://github.com/ferro-eda/ferroeda.org); the developer handbook for
FerroSchem's code stays in the ferroschem repository under `docs/`.

## Work on it

You need Node 22.23.4 or newer.

```sh
npm ci
npm run dev      # local server with live reload
npm run check    # build, then check links, outside hosts and page sizes
```

## Structure

- `src/content/docs/` holds the pages, in Markdown. The folder layout is the URL layout.
  - `start/`: install, first schematic, video tutorials.
  - `guides/`: xschem files, PDKs, simulation, FerroWave, layout checks, phones, AI agents.
  - `reference/`: keyboard shortcuts, command line, commands, file formats.
- `public/examples/inverter.fsch` is the sheet drawn in "Your first schematic". The drawings and the plot
  in `src/assets/inverter-*.svg` are exported from it with `ferroschem-cli`.
- `astro.config.mjs` holds the sidebar. Add a new page there too.
- `src/styles/oxide.css` sets the Oxide colours for the dark and light themes.
- `scripts/check-site.mjs` checks the built site.

## Keep the docs true

Every page describes what FerroSchem really does. When you document a key, a menu, a command or an
option, check it in the ferroschem source first:

- Keys: `crates/ui-egui/src/app/shortcuts.rs` and `crates/ui-egui/src/waveform/keys.rs`.
- Command line: `print_usage` in `apps/ferroschem-cli/src/main.rs`.
- Commands: `crates/engine/src/registry.rs`.

## Before the 29 December 2026 release

- [ ] Add the real installer file names and the web app's address to `start/install.md`.
- [ ] Add the YouTube links to `start/tutorials.md`.
- [ ] Point `docs.ferroeda.org` at GitHub Pages (a `public/CNAME` file and a DNS record), make
      the repo public and run the deploy workflow.

## Licence

- **Content** (the words, code samples and pictures in `src/content/docs/`): Creative Commons
  Attribution 4.0 International (CC BY 4.0), in [`LICENSE-CONTENT`](LICENSE-CONTENT). Credit
  "FerroEDA" and link to docs.ferroeda.org when you reuse it.
- **Code** (configuration, components, styles and scripts that build the site): GPL-3.0-or-later,
  in [`LICENSE`](LICENSE).
- **Inter**, the font: SIL Open Font License 1.1, in `public/licenses/inter-OFL.txt`.
- The FerroEDA, FerroSchem and FerroWave names and the logo are covered by neither licence; they
  follow the FerroEDA brand and trademark policy.
