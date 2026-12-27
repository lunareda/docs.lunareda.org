---
title: MCP tools
description: The 20 tools an AI agent gets when it uses LunarSchem over MCP, with their settings and an example of each.
---

An AI agent that is connected to LunarSchem over [MCP](https://modelcontextprotocol.io/) works with 20 tools. This page
says what each of them does. To connect an agent, see [Use your own AI agent](/guides/agents/#an-mcp-client).

You do not call these tools yourself. The page helps you to see what your agent is doing, and what you can ask of it.

## Which tools an agent gets

| The server is started with | Tools | What is left out |
| --- | --- | --- |
| `mcp` | 20 | Nothing |
| `mcp --connect` | 18 | `open_file` and `save_file`: you open and save in the app |
| `mcp --connect --assistant` | 16 | DRC and LVS too: those stay with you |

The tools for everyday work have names of their own. All other [commands](/reference/commands/) are reached through
[`find_commands`](#find_commands) and [`run_command`](#run_command).

## Files

### open_file

Opens a schematic, a symbol, a layout, a waveform or a folder. The workspace around a design is found by itself, with its PDK and
libraries. A schematic and a layout can be open together.

| Setting | What it is |
| --- | --- |
| `path` | The file or folder. Always needed. |
| `discard` | `true` opens it although the open design has changes that are not saved. Without it the tool refuses. |

```json
{ "path": "designs/amp.lsch" }
```

### save_file

Saves the open schematic or symbol with the subcircuit sheets changed below it, the layout, or a Verilog source that was changed with
`hdl.source.edit`. Until then, edits are only in memory.

| Setting | What it is |
| --- | --- |
| `path` | Where to save. Its ending says what: `.lsch` or `.lsym` for the design, `.gds` or `.gds.gz` for the layout, `.v` for a source. Left out, the design goes to the file it came from. |
| `what` | `design` or `layout`, when there is no `path`. |
| `overwrite` | `true` replaces another file, or one that changed on disk since it was opened. Without it the tool refuses. |

```json
{ "path": "layout/amp.gds" }
```

## Draw a schematic

### lib_search

Finds a part in the built-in library, the PDK and the project. The `id` of a match is what `edit_batch` places.

| Setting | What it is |
| --- | --- |
| `query` | One word, such as `resistor` or `nfet_01v8`. Always needed. |
| `kind` | Only parts from here: `project`, `pdk`, `user` or `builtin`. |
| `library`, `category` | Only parts of this library or category. |
| `limit` | The most matches to give. |

```json
{ "query": "nfet_01v8" }
```

### edit_batch

Changes the open schematic or symbol: places parts, draws wires, sets values. The steps run in order and are **one** undo step. When
one of them fails, none is kept.

| Setting | What it is |
| --- | --- |
| `commands` | The steps. Each has the `id` of a [command](/reference/commands/) marked **edits**, and its `params`. Always needed. |
| `label` | The name of the undo step. |
| `summary` | What the change is for. |

```json
{
  "label": "Add a load",
  "commands": [
    { "id": "sch.instance.place", "params": { "symbol": "devices/capa.sym", "name": "C1", "pos": [200, 60], "props": { "value": "1p" } } },
    { "id": "sch.wire.add", "params": { "a": "R1:P", "b": "C1:P", "lab": "out" } }
  ]
}
```

A wire goes from pin to pin, written `name:pin`, and finds its own way. `lab` names its net. A pin of a bus is written `U1:d[3:0]`.

### doc_instances

Lists the parts on the open sheet: name, symbol, position, and each pin with its name, number and place. It has no settings.

### net_list

Lists the nets of the open sheet, and whether any are shorted. It has no settings.

### erc_run

Checks the open schematic for electrical mistakes: symbols that are not found, open pins, shorts, names used twice.

| Setting | What it is |
| --- | --- |
| `hierarchy` | Check the subcircuit sheets too. |
| `check_grid`, `grid_spacing` | Also look for parts that are off this grid. |
| `strict_drivers` | Stricter rules on what drives a net. |

### netlist_spice

Gives the SPICE netlist of the open schematic. The usual setting is none. `top_is_subckt` writes the sheet as a subcircuit, and
`top_name` names it.

### view_render

Draws the open sheet as a picture, for the agent to look at its own work.

| Setting | What it is |
| --- | --- |
| `format` | `png` or `svg`. |
| `width`, `height` | The size in pixels. |
| `palette` | `dark_ic`, `light_cad` or `paper`. |

## Simulate

### sim_run

Simulates the open schematic with ngspice and loads the results. It runs the analyses written on the sheet, unless `config` gives
another. The answer lists the signals.

| Setting | What it is |
| --- | --- |
| `config` | The analysis for this run: `mode` with `tran`, `ac` or `dc`. |
| `circuit` | `schematic`, `layout` or `both`. `both` runs it as drawn and with the [wires of the layout](/guides/layout/), to compare. |
| `cells`, `layouts` | Which cells to take from their layout, and from which file, when the one found is not the right one. |
| `resistance` | `true` counts the resistance of the layout's wires as well as their capacitance. |

```json
{ "config": { "mode": "tran", "tran": { "step": "1n", "stop": "2u" } } }
```

### sim_measure

Measures one signal of the last run: minimum, maximum, mean, RMS and peak to peak. For a frequency run it gives the gain, the 3 dB
corner, the unity gain frequency and the phase margin.

| Setting | What it is |
| --- | --- |
| `signal` | As `sim_run` names it, such as `v(out)`. Always needed. |
| `plot` | Which analysis, counted from 0, when the run had several. |
| `threshold`, `edge` | Also give the times at which the signal crosses this value: `rising`, `falling` or `both`. |
| `cursor_a`, `cursor_b` | Also give the values at these two times. |
| `window` | `[from, to]`: take the minimum, maximum, mean and RMS from this part of the time or frequency axis only. |
| `ref_signal` | For a frequency run: divide by this signal first. With `v(in)` you get the gain from input to output. |
| `all_corners` | Measure every corner of the last run, or the schematic and the layout after `both`. |

```json
{ "signal": "v(out)", "threshold": 0.9, "all_corners": true }
```

The answer says `"stale": true` when the circuit was changed after the run.

### sim_plot_render

Draws signals of the last run as a picture.

| Setting | What it is |
| --- | --- |
| `signals` | The signals to draw. |
| `plot` | Which analysis, counted from 0. |
| `x_range`, `x_scale` | The part to show, and `linear` or `log10`. |
| `format`, `width`, `height`, `theme` | How the picture looks. |

### hdl_test_run

Runs the Verilog and VHDL testbenches of the open project and says which pass. The project's `lunarschem.toml` names
[the sources](/guides/digital/#start-a-digital-workspace).

| Setting | What it is |
| --- | --- |
| `tests` | Only these testbenches; all by default. |
| `simulator` | `icarus`, `verilator` or `ghdl`. |
| `project_dir` | The folder of another project than the open one. |
| `files` | The sources themselves, each with its `path` and `text`, in place of a project. |
| `trusted` | `true` allows code that reaches outside the run. See [Safety](/guides/digital/#safety). With `--assistant` this is refused. |

## Lay out

Lengths are in micrometres. Layers are written as `68/20`: the layer's number and datatype.

### layout_batch

Changes the open layout: draws wires, vias, shapes and labels, moves and deletes. Like `edit_batch`, it is one undo step, and all or
nothing.

| Setting | What it is |
| --- | --- |
| `steps` | The steps. Each has the `id` of a `layout.` [command](/reference/commands/#drawing-layouts) marked **edits**, and its `params`. Always needed. |
| `label` | The name of the undo step. |

```json
{
  "label": "Wire out",
  "steps": [
    { "id": "layout.wire.add", "params": { "legs": [
      { "layer": "67/20", "points": [[1.8, 4.4]] },
      { "layer": "68/20", "points": [[1.8, 4.4], [1.8, 8.6]] }
    ] } }
  ]
}
```

A wire that changes its layer gets its vias by itself. To start a layout, the agent runs `layout.new` and `layout.devices.place`
with `run_command`; the second puts in every device of the open schematic.

### layout_probe

Compares the open layout with the open schematic: which devices and nets are missing, what is still to be wired, and shorts.

| Setting | What it is |
| --- | --- |
| `net`, `device` | Find this one in the layout instead. |
| `at` | `[x, y]`: say what is there. |

### layout_render

Draws the open layout as a picture.

| Setting | What it is |
| --- | --- |
| `view` | The part to show: `[x0, y0, x1, y1]`. |
| `layers` | Only these layers. |
| `markers` | Draw the last DRC results on top. |
| `cell`, `format`, `width`, `height` | Which cell, and how the picture looks. |

### verify_drc_klayout

Checks the open layout against the PDK's design rules with KLayout. Only the `status` `clean` is a pass.

| Setting | What it is |
| --- | --- |
| `layout`, `cell` | Another file or cell than the open one. |
| `deck` | Another rule file than the PDK's. |
| `max_markers` | The most violations to list. |

`verify.drc.magic`, through `run_command`, does the same with Magic.

### verify_lvs_run

Compares the layout with the open schematic. Only the `status` `match` is a pass.

When a cell takes its supply from a name that only its testbench makes one net, open the testbench and give `schematic_cell`.
Otherwise the supply counts as many nets, and `notes` in the answer says so.

| Setting | What it is |
| --- | --- |
| `tool` | `netgen`, the default, or `klayout`. |
| `layout`, `cell` | Another file or cell than the open one. |
| `schematic_netlist`, `schematic_cell` | Compare with this SPICE file, or with this subcircuit. |

## Everything else

### find_commands

Finds commands that have no tool of their own. Without settings it lists the areas.

| Setting | What it is |
| --- | --- |
| `query` | A word or two, such as `corners`. The best matches come with all their settings. |
| `area` | List all commands of one area, such as `sim` or `layout`. |

### run_command

Runs any [command](/reference/commands/) by its name.

| Setting | What it is |
| --- | --- |
| `id` | The command. Always needed. |
| `params` | Its settings, as `find_commands` shows them. |

```json
{ "id": "sim.corners.set", "params": { "preset": "pvt" } }
```

With `--assistant`, what the [assistant may not do](/guides/agents/#what-the-assistant-cannot-do) is refused here too.

## When something goes wrong

- **An answer can carry a note.** It tells the agent about a symbol that was not found or a setting that does not exist.
- **An answer with `"staged": true` has changed nothing yet.** The edit waits for your approval in the app.
- **The app was closed.** With `--connect` the tools say so. Open the app again, and the agent goes on by itself.
- **A check that did not finish is not a pass.** `problems` says why, such as a program that is not installed. See
  [Toolchains](/toolchains/).
