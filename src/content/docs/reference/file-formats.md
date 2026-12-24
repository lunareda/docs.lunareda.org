---
title: File formats
description: FerroSchem's own .fsch and .fsym files, the xschem files it reads and writes, and the other files it works with.
---

| Extension | What it holds | Written by |
| --- | --- | --- |
| `.fsch` | A schematic in FerroSchem's own format | FerroSchem |
| `.fsym` | A symbol in FerroSchem's own format | FerroSchem |
| `.sch` | An xschem schematic | FerroSchem and xschem |
| `.sym` | An xschem symbol | FerroSchem and xschem |
| `ferroschem.toml` or `ferroschem.yaml` | [Workspace](/guides/workspaces/) and project settings | You, or FerroSchem from an `xschemrc` |
| `ferroschem.local.toml` or `.yaml` | Workspace settings for one computer only | You, or FerroSchem |
| `xschemrc` | xschem project settings | xschem; FerroSchem reads it |

Both formats hold the same design, so you can convert either way without losing anything. See
[Convert between formats](/guides/xschem/#convert-between-formats).

FerroSchem also reads and writes these files from other tools:

| Extension | What it holds | FerroSchem |
| --- | --- | --- |
| `.spice`, `.cir`, `.lib` | SPICE netlists and model files | Writes netlists; imports [model files](/guides/models/) |
| `.v`, `.sv`, `.vh` | Verilog | Writes netlists; edits, checks and simulates sources |
| `.vhd`, `.vhdl` | VHDL | Writes netlists; edits, checks and simulates sources |
| `.va` | Verilog-A models | Compiles them with OpenVAF |
| `.raw` | ngspice results | Reads and writes |
| `.vcd`, `.fst` | Digital waveforms from Verilog and VHDL simulators | Reads |
| `.gds`, `.gds.gz` | GDSII layouts | Reads; checks `.gds` |
| `.mag` | Magic layouts | Reads and checks (desktop) |
| `.def`, `.lef` | Placed and routed blocks, and the outlines of cells | Reads (desktop) |
| `.lyp` | KLayout layer properties | Reads |

## Open a file

Choose **File > Open...**, or drop files on the window, several at once if you like. FerroSchem opens
each one by its kind:

- Schematics, symbols, layouts, waveforms, and [Verilog and VHDL](/guides/digital/#write) open in tabs of their own.
- SPICE model files open in the [Import Model File](/guides/models/) dialog. Picked in the
  **Workspace** panel, they open as text instead.
- Lua and Tcl scripts open in the Script Console. They run only when you say so.

## `.fsch` and `.fsym`

FerroSchem's own files are plain text written as S-expressions: nested lists in brackets. Each
wire, part and property sits on its own line, so a change shows up clearly in a diff and merges
cleanly in version control.

A schematic with one 10 kΩ resistor and one wire:

```lisp
(ferroschem_sch
  (version 1)
  (wire (from 0 -30) (to 0 -60))
  (instance "devices/res.sym" (at 0 0) (rot 0) (flip false) (prop "name" "R1") (prop "value" "10k") (prop "m" "1"))
)
```

A resistor symbol with two pins:

```lisp
(ferroschem_sym (version 1)
  (prop "type" "resistor")
  (prop "format" "@name @pinlist @value m=@m")
  (pin "P" (dir inout) (at 0 -30) (size 5 5) (prop "pinnumber" "1"))
  (pin "M" (dir inout) (at 0 30)  (size 5 5) (prop "pinnumber" "2"))
  (line (layer symbol_body) (from 0 20) (to 0 30))
)
```

The symbol's `format` property is the template for its netlist line. `@name`, `@pinlist` and
`@value` are filled in from the part on the schematic, so the resistor above becomes:

```
R1 net1 net2 10k m=1
```

## Subcircuit sheets

Each subcircuit sheet is saved to a file of its own, next to its parent, so a hierarchy stays a
set of ordinary files you can open one at a time.

## Netlists

FerroSchem writes SPICE, Verilog and VHDL netlists:

```sh
ferroschem-cli netlist amp.sch -o amp.spice
ferroschem-cli netlist counter.sch --format verilog -o counter.v
ferroschem-cli netlist counter.sch --format vhdl -o counter.vhd
```
