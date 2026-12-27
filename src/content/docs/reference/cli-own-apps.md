---
title: LunarLayout and LunarWave programs
description: Every command and option of the lunarlayout and lunarwave programs - inspect, draw, edit and check layouts, and list and plot simulation results without LunarSchem.
---

LunarLayout and LunarWave are built into LunarSchem, and [`lunarschem-cli`](/reference/cli/) does most of what is on this page. Each is
also a program of its own, with a window and a few commands. You need them only to work without LunarSchem.

They are built from source, with [Rust](https://rustup.rs):

```sh
cargo install --git https://github.com/lunareda/lunarlayout lunarlayout-app
cargo install --git https://github.com/lunareda/lunarwave lunarwave-app
```

Both programs answer to `--help`, also after a command, and to `--version`.

## lunarlayout

```sh
lunarlayout chip.gds
lunarlayout chip.gds --lyrdb violations.lyrdb --netlist chip.spice
```

Without a command, it opens the window, with the layout if you name one. It reads `.gds`, `.gds.gz`, `.mag`, `.def` and `.lef` files.

| Option | What it does |
| --- | --- |
| `--lyp <file>` | Take the layer colours from this KLayout file. |
| `--lyrdb <file>` | Show the violations in this KLayout marker database. |
| `--netlist <file>` | Show the devices and nets of this SPICE netlist beside the layout. |

### inspect

Print the cells, layers and size of a layout as JSON.

```sh
lunarlayout inspect chip.gds
lunarlayout inspect chip.gds --cell inverter
```

| Option | What it does |
| --- | --- |
| `--cell <name>` | The cell to measure. The biggest top cell unless set. |

### render

Draw a layout.

```sh
lunarlayout render chip.gds -o chip.png --width 1600 --height 1200
```

| Option | What it does |
| --- | --- |
| `-o <file>`, `--output <file>` | The picture: `.svg` or `.png`. Required. |
| `--cell <name>` | The cell to draw. The biggest top cell unless set. |
| `--lyp <file>` | Take the layer colours from this KLayout file. |
| `--width <pixels>`, `--height <pixels>` | The size, 1200 by 900 unless set, 8192 at most. |

### exec

Draw or change a layout from a JSON list of commands. They are done as a whole: if one fails, nothing is saved.

```sh
echo '[{"id":"layout.cell.add","params":{"name":"top"}},
  {"id":"layout.shape.add","params":{"layer":"68/20","rect":[0,0,1,0.5]}}]' > edits.json
lunarlayout exec --commands edits.json -o new.gds
```

| Option | What it does |
| --- | --- |
| `<file>` | The layout to change. Without one, it starts empty, or with a cell `top` when you name a PDK. |
| `--commands <file>` | The list. Required. The command `layout.commands` answers with all that there are. |
| `-o <file>`, `--output <file>` | Save the result as `.gds` or `.gds.gz`. Without it, only the answers are printed. |
| `--pdk <name>` | Draw wires, vias and devices by the rules of this PDK, such as `sky130A`, `gf180mcu` or `ihp-sg13g2`. |

### drc, lvs and pex {#lunarlayout-checks}

Check a layout with the rules of a PDK, compare it with a netlist, or extract its netlist. These need
[Magic, KLayout or Netgen](/toolchains/) and an [installed PDK](/guides/pdks/).

```sh
lunarlayout drc chip.gds --pdk sky130A
lunarlayout lvs chip.gds chip.spice --pdk sky130A
lunarlayout pex chip.gds --pdk sky130A -o extracted.spice
```

They exit with 0 when nothing is wrong, 2 when they find a violation or a difference, and 1 when something failed or did not finish.

| Option | For | What it does |
| --- | --- | --- |
| `--cell <name>` | all | The layout cell. For `lvs`, the one with the name of the netlist's circuit unless set. For the others, the biggest top cell. |
| `--pdk <name>` | all | The PDK. Needed when more than one suits the layout and the `PDK` variable is not set. |
| `--pdk-root <dir>` | all | The folder that holds your PDKs. `PDK_ROOT` unless set. |
| `--timeout <secs>` | all | Stop a tool that takes longer. |
| `--log <file>` | all | Keep the tool's own log. |
| `--json` | all | Print the full report as JSON. |
| `--tool klayout\|magic` | `drc` | The tool. KLayout unless set, and Magic for `.mag` files. |
| `--deck <file>` | `drc` | A KLayout rule deck instead of the PDK's. |
| `--deck-option <name=value>` | `drc`, `lvs` | A setting for the KLayout deck. Repeat it for more. |
| `--tool netgen\|klayout` | `lvs` | Magic and Netgen (the default), or the PDK's KLayout deck. |
| `--netlist-cell <name>` | `lvs` | The circuit in the netlist, when its name differs from the layout's. |
| `--include <file>` | `lvs` | A SPICE file with more of the circuits that the netlist uses. Repeat it for more. |
| `--black-box <cell>` | `lvs` | Accept that this cell has no circuit and only its pins are compared. Repeat it for more. |
| `-o <file>`, `--output <file>` | `pex` | Write the netlist to this file instead of printing it. |
| `--resistance` | `pex` | Extract the wires' resistance as well as capacitance. |

LunarLayout looks for the programs on your `PATH`. `MAGIC_BIN`, `KLAYOUT_BIN` and `NETGEN_BIN` name others.

## lunarwave

```sh
lunarwave out.raw run.vcd
```

Without a command, it opens each file in a tab of its window. It reads SPICE results (`.raw`), and VCD and FST files. The
[guide](/guides/lunarwave/) covers the viewer.

A command exits with 0 when it worked, 2 when it was not understood, and 1 when it failed.

### info

List the plots of a file, with their signals.

```sh
lunarwave info out.raw
```

### render {#lunarwave-render}

Draw a plot, or write its values as a table.

```sh
lunarwave render out.raw
lunarwave render out.raw -s 'v(out)' -s 'v(in)-v(out)' --stack -o plot.png
lunarwave render run.vcd -s tb.count -o count.svg
```

| Option | What it does |
| --- | --- |
| `-o <file>`, `--output <file>` | The file to write: `.svg`, `.png` or `.csv`. The name of the input with `.svg` unless set. |
| `-s <name>`, `--signal <name>` | A signal or an [expression](/guides/lunarwave/#plot-an-expression). Repeat it for more. The first voltages unless set. |
| `--stack` | One pane for each signal. |
| `--plot <name\|number>` | The plot, by a part of its name or by its number in `info`. The first one with data unless set. |
| `--size <width>x<height>` | The size in pixels, 1280x720 unless set. Each side can be 64 to 8192. |
| `--theme <name>` | `dark`, `high-contrast-dark`, `warm-dark`, `light`, `warm-light` or `paper`. |
