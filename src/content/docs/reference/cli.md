---
title: Command line
description: The ferroschem-cli tool renders, netlists, checks, converts and simulates schematics without opening the app.
---

`ferroschem-cli` does everything the app does, without a window. Use it in scripts, in continuous
integration, or to let an agent drive FerroSchem.

```sh
ferroschem-cli --help
```

Options that most commands share:

| Option | What it does |
| --- | --- |
| `--lib <dir>` | Add a folder of symbols. Repeat it for more folders. |
| `--descend <inst>` | Work on a subcircuit instead of the top sheet, by instance name. Repeat it to go deeper. |
| `--rcfile <path>` | Read this `xschemrc` for libraries and settings. |
| `--project <path>` | The project folder. |
| `--no-rcfile` | Ignore any `xschemrc`. |
| `--json` | Print the result as JSON instead of text. |

## render

Draw a schematic or symbol to an SVG or PNG file.

```sh
ferroschem-cli render amp.sch -o amp.svg
ferroschem-cli render amp.sch -o amp.png --palette paper --width 1600 --grid
```

`--palette` picks the colours: `dark_ic`, `light_cad` or `paper`.

## netlist

Write a SPICE, Verilog or VHDL netlist.

```sh
ferroschem-cli netlist amp.sch -o amp.spice
ferroschem-cli netlist top.sch --flat -o top_flat.spice
ferroschem-cli netlist counter.sch --format verilog -o counter.v
```

| Option | What it does |
| --- | --- |
| `--format spice\|verilog\|vhdl` | The netlist language. SPICE is the default. |
| `--flat` | Write one flat netlist with no subcircuits. |
| `--top-is-subckt` | Wrap the top sheet in a subcircuit. |
| `--lvs-netlist` | Write a netlist meant for layout-versus-schematic checks. |
| `--split-files` | Write each module to a file of its own (Verilog and VHDL). |
| `--strict` | Stop on problems instead of warning. |

## erc

Run the electrical rules check: shorted nets, inputs that nothing drives, and nets with more than
one driver.

```sh
ferroschem-cli erc amp.sch --hierarchy
```

`--hierarchy` checks every sheet below the top one too, and `--check-grid <step>` reports anything
off the grid. With `--strict`, warnings fail the check as well.

## export

Convert between FerroSchem's own format and xschem's.

```sh
ferroschem-cli export amp.sch -o amp.fsch --format native
ferroschem-cli export amp.fsch -o amp.sch --format xschem
```

## make-symbol

Make a symbol for a schematic from its pins, so you can use it as a subcircuit.

```sh
ferroschem-cli make-symbol opamp.sch -o opamp.sym
```

`--layout classic` puts inputs on the left and outputs on the right; `--layout power-tb` also puts
supply pins on the top and bottom.

## exec

Run any [command](/reference/commands/) on a file, then save, render or netlist the result.

```sh
ferroschem-cli exec amp.fsch --cmd erc.run --json
ferroschem-cli exec --new --batch edits.json -o new.fsch --render new.svg
```

`--batch <file>` runs a list of commands from a JSON file as one undo step, and `--batch -` reads
it from standard input.

## sim

Simulate a schematic with ngspice, or open results from a `.raw` file.

```sh
ferroschem-cli sim amp.sch --op --op-summary
ferroschem-cli sim amp.sch --tran 1n 2u --signal "v(out)" --plot step.svg
ferroschem-cli sim amp.sch --ac dec 20 1 1G --raw-out amp.raw
ferroschem-cli sim amp.sch --tran 1n 2u --measure "v(out)" --json
ferroschem-cli sim --raw amp.raw --signal "v(out)" --plot bode.svg
```

| Option | What it does |
| --- | --- |
| `--op` | Operating point |
| `--tran <step> <stop> [start]` | Transient |
| `--ac <dec\|oct\|lin> <points> <f0> <f1>` | AC sweep |
| `--dc <source> <start> <stop> <step>` | DC sweep |
| `--corner <name[:temp[:section]]>` | Add a corner. Repeat it for more. |
| `--signal <name>` | A signal to plot or print. Repeat it for more. |
| `--measure <signal>` | Report measurements of a signal, such as its minimum, maximum, rise time, overshoot and settling. Repeat it for more signals. |
| `--plot <file.svg\|png>` | Save a plot of the signals. |
| `--raw-out <file>` | Keep ngspice's raw results. |
| `--deck-out <file>` | Keep the netlist that was simulated. |
| `--overlay-raw <file>` | Draw another run's results on the same plot. |
| `--no-currents` | Save node voltages only, which makes large runs smaller. |
| `--timeout <secs>` | Stop a run that takes too long. |

## layout

Look at a GDSII or Magic layout without opening a layout tool.

```sh
ferroschem-cli layout inspect inv.gds --pdk sky130A --cells
ferroschem-cli layout render inv.gds --pdk sky130A -o inv.png
```

## drc, lvs and pex

Check a layout with KLayout, Magic and Netgen. [Check a layout](/guides/layout/) explains each one.

```sh
ferroschem-cli drc inv.gds --pdk sky130A
ferroschem-cli lvs inv.gds inv.sch --pdk sky130A
ferroschem-cli pex inv.gds --pdk sky130A -o inv_pex.spice
```

| Option | What it does |
| --- | --- |
| `--pdk <name>` | The PDK to use, such as `sky130A`. The default is the `PDK` variable. |
| `--pdk-root <dir>` | The folder that holds your PDKs. The default is `PDK_ROOT`. |
| `--cell <name>` | The layout cell to check. |
| `--tool klayout\|magic` | The tool for `drc`. |
| `--render <file.svg\|png>` | Draw the layout with the `drc` violations marked. |
| `--black-box <cell>` | For `lvs`, compare this cell by its pins only. |
| `--resistance` | For `pex`, extract the wires' resistance as well as capacitance. |
| `--testbench <file>` | For `pex`, simulate this testbench with and without the layout's wires. |
| `--timeout <secs>` | Stop a tool that takes too long. |
| `--log <file>` | Keep the tool's own log. |

## lib

List, search and look at the parts in your symbol libraries.

```sh
ferroschem-cli lib list --lib ~/pdk/symbols
ferroschem-cli lib search nmos --kind pdk
ferroschem-cli lib inspect devices/res.sym --png res.png
```

## mcp

Run FerroSchem as an MCP server for an AI agent. See [Use your own AI agent](/guides/agents/).

```sh
ferroschem-cli mcp --open amp.fsch
ferroschem-cli mcp --connect
```

## rpc and connect

`rpc` runs a FerroSchem session that reads JSON-RPC commands from standard input, for your own
tools. `connect` sends one command to the desktop app that is already running.

```sh
ferroschem-cli connect --ping
ferroschem-cli connect net.list
```

## sim-bridge

Lets the web app run simulations on your own computer, with your installed ngspice, OpenVAF and
PDKs, instead of the copy of ngspice inside the browser. It listens only on your own machine and
needs a token.

```sh
ferroschem-cli sim-bridge --token <token>
```

Then pick **Local bridge** in the web app's Preferences.
