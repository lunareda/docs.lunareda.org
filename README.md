<!-- SPDX-License-Identifier: GPL-3.0-or-later -->
<div align="center">

<img src="public/lunareda-favicon.svg" width="96" alt="">

# LunarEDA docs

**The user guide for LunarSchem, LunarWave and LunarLayout.**

[![Checks](https://github.com/lunareda/docs.lunareda.org/actions/workflows/check.yml/badge.svg?branch=main)](https://github.com/lunareda/docs.lunareda.org/actions/workflows/check.yml)
[![Published](https://github.com/lunareda/docs.lunareda.org/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/lunareda/docs.lunareda.org/actions/workflows/deploy.yml)
[![Text: CC BY 4.0](https://img.shields.io/badge/text-CC%20BY%204.0-fabd2f)](LICENSE-CONTENT)
[![Code: GPL-3.0-or-later](https://img.shields.io/badge/code-GPL--3.0--or--later-fabd2f)](LICENSE)

**Read them at [docs.lunareda.org](https://docs.lunareda.org)**

</div>

| Start here | What you find |
| :--- | :--- |
| [Your first schematic](src/content/docs/start/first-schematic.mdx) | Draw an inverter, check it and simulate it |
| [Tutorials and examples](src/content/docs/start/tutorials.md) | An analog, a digital and a mixed-signal design, each from start to finish |
| [Install](src/content/docs/install/index.md) | macOS, Windows, Linux and the web app |
| [Toolchains](src/content/docs/toolchains/index.md) | The simulators, PDKs and layout tools that LunarSchem works with |
| [Command line](src/content/docs/reference/cli.md) | Every `lunarschem-cli` command |

## Fix or add something

Found a mistake, or a step that did not work for you? [Open an issue](https://github.com/lunareda/docs.lunareda.org/issues),
or change the page and send a pull request. The pages are Markdown, in [`src/content/docs/`](src/content/docs), and the
folders are the addresses on the site.

You need Node 22.23.4 or newer.

```sh
npm ci
npm run dev      # local preview with live reload
npm run check    # build, then check links, the pages LunarSchem links to, outside hosts and page sizes
```

Run `npm run check` before you send a change. The site is built with [Astro](https://astro.build/) and
[Starlight](https://starlight.astro.build/). [`AGENTS.md`](AGENTS.md) has the writing rules, for people and agents alike.

<details>
<summary><b>Where everything is</b></summary>

- `src/content/docs/` holds the pages.
  - `start/`: first schematic, tutorials and examples.
  - `install/`: one page per system (macOS, Windows, Linux), the web app, updates, and one page for the systems not
    tested yet.
  - `toolchains/`: the open-source tools LunarSchem runs (ngspice, PDKs with ciel, Verilog and VHDL simulators, OpenVAF
    and C compilers, the layout tools, Python and Tcl) and how it finds them.
  - `guides/`: the window, drawing, subcircuits, xschem files, workspaces, PDKs, simulation, external models, Verilog and
    VHDL, LunarWave, layout, undo history and recovery, phones, scripts and AI agents.
  - `reference/`: keyboard shortcuts, command line, commands, file formats, licences and privacy.
- `examples/` holds the finished designs of the tutorials. Change a design here together with its page.
  `src/pages/examples/` makes the downloads from it when the site is built: a zip of each workspace. A new design needs a
  file there too.
- `src/assets/tutorials/` and `src/assets/guides/` hold the pictures, taken in the desktop app.
- `astro.config.mjs` holds the sidebar. Add a new page there too.
- `src/styles/oxide.css` sets the colours for the dark and light themes.
- `scripts/check-site.mjs` checks the built site. `scripts/lunarschem-pages.txt` lists the pages and headings that the app
  links to: when one of them moves, leave a redirect at its old address.

</details>

<details>
<summary><b>Keep the docs true</b></summary>

Every page describes what LunarSchem really does. When you document a key, a menu, a command or an option, check it in the
[lunarschem](https://github.com/lunareda/lunarschem) source first:

- Keys: `crates/ui-egui/src/app/shortcuts.rs`; the waveform keys are in the LunarWave repository
  (`crates/lunarwave-egui/src/interact/keys.rs`) and the layout editor's in LunarLayout
  (`crates/lunarlayout-egui/src/view/input.rs`).
- Command line: `print_usage` in `apps/lunarschem-cli/src/main.rs` (`lunarschem-cli help`).
- Commands: `crates/engine/src/commands/registry.rs`, or `lunarschem-cli exec --new --cmd cmd.list --json`.
- Tools and where they are found: `crates/toolpaths/src/`.
- Installers: `.github/workflows/release.yml`.

The toolchain pages follow each tool's own documentation. Mark a step "not yet verified" until it has been run on that
system, and drop the mark once it has.

</details>

Every push to `main` builds the site and publishes it with GitHub Pages at [docs.lunareda.org](https://docs.lunareda.org).

## Licence

- **Text, code samples and pictures** in `src/content/docs/`: [CC BY 4.0](LICENSE-CONTENT). Credit "LunarEDA" and link to
  docs.lunareda.org when you reuse them.
- **Everything that builds the site**, and the designs in `examples/`: [GPL-3.0-or-later](LICENSE).
- **SKY130 standard cells** in the layouts of `examples/my-pwm/`: Apache License 2.0, Copyright 2020 The
  SkyWater PDK Authors, in `examples/LICENSE-SKY130`.
- **Inter**, the font: SIL Open Font License 1.1, in `public/licenses/inter-OFL.txt`.
- **The LunarEDA names and logos** are covered by neither; they follow the
  [trademark policy](https://github.com/lunareda/.github/blob/main/TRADEMARK.md).
