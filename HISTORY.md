<!-- SPDX-License-Identifier: GPL-3.0-or-later -->

# docs.lunareda.org history

This file records the private development of the LunarEDA documentation, first for FerroSchem
and FerroWave, from 13 to 28 December 2026, before the repository went public. It is not
updated; the public git history continues from here. Dates are the dates of the commits in the
private repository (71 commits on `main` by 28 December).

## Overview

The documentation at docs.lunareda.org, built with Starlight on Astro. Every push to `main`
publishes it to GitHub Pages. Text and pictures are CC BY 4.0; the code that builds the site and
the designs in `examples/` are GPL-3.0-or-later.

## Timeline

### 13 December: start

- FerroSchem and FerroWave docs on Starlight, their licences, the logo, and PDK, layout and
  phone guides.

### 20 to 22 December: complete for the release

- 20 December: complete docs for the planned release.
- 22 December: layout and waveform tabs, opening files, Verilog-A models and layout PDKs, layout
  checks over the bridge and remote use, Export for xschem, the SKY130 pack beside other PDKs.

### 24 to 25 December: toolchains and tutorials

- 24 December: one tested toolchain page per system, Linux steps tested on Ubuntu 26.04, and a
  guide to writing, testing and laying out Verilog and VHDL.
- 25 December: step-by-step tutorials with pictures and their designs, macOS steps tested on a
  new macOS 27, a new home page, three supported systems, and the new names FerroMicro and
  FerroSignal.

### 26 December: LunarEDA

- How symbols link to schematics and HDL sources, `lunarschem-cli serve`, IHP models on a Mac,
  where PDK check results come from, and the docs became LunarEDA's at docs.lunareda.org.

### 27 to 28 December: reference and release

- 27 December: every `lunarschem-cli` command and option, the LunarLayout and LunarWave programs,
  the MCP tools and the skill for agents, Yosys and LibreLane on Windows, what a Windows user
  should know, the PDK compatibility results, the SKY130 licence for the tutorial layouts, and a
  check of the pages LunarSchem links to.
- 28 December: the PDK checks of 27 and 28 December, and the IHP SRAM LVS known issue for all
  30 macros.

## Before the public start

The history was tidied before the repository went public. Branches, tags, dates and commit
messages were kept. Commit ids changed, so a commit id quoted in an older file is not in the
public repository.

## State at the public start (28 December 2026)

- The docs describe LunarSchem 0.1.0; they go live after the repositories are public.
