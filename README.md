# docs.lunareda.org

The user docs for LunarSchem and LunarWave, built with [Astro](https://astro.build/) and
[Starlight](https://starlight.astro.build/). The main site is in
[lunareda/lunareda.org](https://github.com/lunareda/lunareda.org); the developer handbook for
LunarSchem's code stays in the lunarschem repository under `docs/`.

## Work on it

You need Node 22.23.4 or newer.

```sh
npm ci
npm run dev      # local server with live reload
npm run check    # build, then check links, outside hosts and page sizes
```

## Structure

- `src/content/docs/` holds the pages, in Markdown. The folder layout is the URL layout.
  - `start/`: first schematic, tutorials and examples.
  - `install/`: one page per system (macOS, Windows, Linux), the web
    app, updates, and one page for the systems not tested yet.
  - `toolchains/`: the open-source tools LunarSchem runs (ngspice, PDKs with ciel, Verilog and VHDL
    simulators, OpenVAF and C compilers, the layout tools, Python and Tcl) and how it finds them.
  - `guides/`: the window, drawing, symbols and subcircuits, xschem files, workspaces, PDKs, simulation, external models, Verilog and VHDL,
    LunarWave, layout checks, undo history and recovery, phones, AI agents.
  - `reference/`: keyboard shortcuts, command line, commands, file formats, licences and privacy.
- `examples/` holds the finished designs of the tutorials. Change a design here together with its page.
  `src/pages/examples/` makes the downloads from it when the site is built: a zip of each workspace.
  A new design needs a file there too.
- `src/assets/tutorials/` and `src/assets/guides/` hold the pictures, taken in the desktop app.
- `astro.config.mjs` holds the sidebar. Add a new page there too.
- `src/styles/oxide.css` sets the Oxide colours for the dark and light themes.
- `scripts/check-site.mjs` checks the built site.

## Keep the docs true

Every page describes what LunarSchem really does. When you document a key, a menu, a command or an
option, check it in the lunarschem source first:

- Keys: `crates/ui-egui/src/app/shortcuts.rs`; the waveform keys are in the LunarWave repository
  (`crates/lunarwave-egui/src/interact/keys.rs`) and the layout editor's in LunarLayout
  (`crates/lunarlayout-egui/src/view/input.rs`).
- Command line: `print_usage` in `apps/lunarschem-cli/src/main.rs` (`lunarschem-cli help`).
- Commands: `crates/engine/src/commands/registry.rs`, or
  `lunarschem-cli exec --new --cmd cmd.list --json`.
- Tools and where they are found: `crates/toolpaths/src/`.
- Installers: `.github/workflows/release.yml`.

The toolchain pages follow each tool's own documentation. Mark a step "not yet verified" until it
has been run on that system, and drop the mark once it has.

## Publishing

- [ ] Point `docs.lunareda.org` at GitHub Pages (a `public/CNAME` file and a DNS record), make
      the repo public and run the deploy workflow.
- [ ] Add video links to `start/tutorials.md` as they are published.

## Licence

- **Content** (the words, code samples and pictures in `src/content/docs/`): Creative Commons
  Attribution 4.0 International (CC BY 4.0), in [`LICENSE-CONTENT`](LICENSE-CONTENT). Credit
  "LunarEDA" and link to docs.lunareda.org when you reuse it.
- **Code** (configuration, components, styles and scripts that build the site) and the designs in
  `examples/`: GPL-3.0-or-later, in [`LICENSE`](LICENSE).
- **Inter**, the font: SIL Open Font License 1.1, in `public/licenses/inter-OFL.txt`.
- The LunarEDA, LunarSchem and LunarWave names and the logo are covered by neither licence; they
  follow the LunarEDA brand and trademark policy.
