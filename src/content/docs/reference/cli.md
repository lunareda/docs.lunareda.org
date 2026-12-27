---
title: Command line
description: Every lunarschem-cli command and option, with an example for each - render, netlist, check, convert and simulate schematics, check layouts, run Verilog and VHDL, and manage workspaces without opening the app.
---

`lunarschem-cli` does the app's work without a window. Use it in scripts, in continuous integration, or
to let an agent drive LunarSchem. It comes with every download; see the
[install page](/install/) for your system to put it on your `PATH`.

```sh
lunarschem-cli help
```

`help` prints every command with its options, `<command> --help` those of one command, and `--version` the version.

| To do this | Use |
| --- | --- |
| Draw, netlist, check or convert a schematic | [render](#render), [netlist](#netlist), [erc](#erc), [export](#export), [make-symbol](#make-symbol) |
| Find a part | [lib](#lib) |
| Change a schematic from a script | [exec](#exec), [rpc](#rpc) |
| Simulate | [sim](#sim), or [test](/reference/cli-workspaces/#test) for a workspace's testbenches |
| Work with Verilog and VHDL | [hdl](#hdl) |
| Look at or check a layout | [layout](#layout), [drc, lvs and pex](#drc-lvs-and-pex) |
| Set up a project and this computer | [Command line for workspaces](/reference/cli-workspaces/) |
| Use LunarSchem in a browser | [serve](#serve), [sim-bridge](#sim-bridge) |
| Connect an AI agent or the running app | [mcp](#mcp), [connect](#connect) |

The examples use the finished designs of the [tutorials](/start/tutorials/): the files
[inverter.lsch](/examples/inverter.lsch), [my-amp.zip](/examples/my-amp.zip) and
[my-pwm.zip](/examples/my-pwm.zip). Each example says which folder to be in. `my-amp` and `my-pwm` need the
[SKY130 PDK](/guides/pdks/).

## Options for every command

| Option | What it does |
| --- | --- |
| `--workspace <dir>` | Use this [workspace](/guides/workspaces/) instead of the one found from the input file or the current folder. |
| `--tool <name>=<path>` | Use this program or folder for one run, such as `--tool ngspice=/opt/ngspice/bin/ngspice`. Repeat it for more. See [How LunarSchem finds tools](/toolchains/finding-tools/#environment-variables) for the names. |

These mean the same wherever a command has them:

| Option | What it does |
| --- | --- |
| `-o <file>`, `--output <file>` | The file to write. Missing folders are made, and a file that is there is written over. |
| `--lib <dir>` | Add a folder of symbols. Repeat it for more folders. |
| `--descend <inst>` | Work on a subcircuit instead of the top sheet, by instance name. Repeat it to go deeper. |
| `--json` | Print the result as JSON, for scripts. It often says more than the text does. |

`netlist`, `erc`, `sim` and `rpc` can also be told which project settings to read:

| Option | What it does |
| --- | --- |
| `--rcfile <file>` | Read this `xschemrc` for libraries and settings. |
| `--project <file>` | Read this workspace file, such as `my-amp/lunarschem.toml`. Name the file, not its folder. |
| `--no-rcfile` | Ignore an `xschemrc` found next to the design. |

### Exit codes

A command exits with 0 when it worked and 1 when it did not. Some also use 2, so that a script can tell a problem in
the design from a run that failed:

| Command | 0 | 1 | 2 |
| --- | --- | --- | --- |
| `erc` | No errors | Errors found, or the check could not run | |
| `check`, `doctor`, `lock --check` | Fine | Problems found | |
| `test` | Every testbench passed | One failed, or could not run | |
| `sim` | The run reached its end | It could not run, or ngspice broke it off. The results until then are still written | |
| `drc`, `lvs` | Clean, or a match | The check did not finish | Violations, or a mismatch |
| `pex` | Done | The extraction is not complete | |
| `hdl lint`, `sim`, `test`, `layout` | Passed | Could not run | Errors in the code, a failed test, or a layout with problems |
| `hdl format --check` | Nothing to change | Could not run | A file would change |

## Design commands

### render

Draw a schematic or symbol to an SVG or PNG file. In the folder of `inverter.lsch`:

```sh
lunarschem-cli render inverter.lsch -o inverter.svg
lunarschem-cli render inverter.lsch -o inverter.png --palette paper --width 1600 --grid
```

| Option | What it does |
| --- | --- |
| `-o <file>` | The picture to write. Needed. |
| `--format svg\|png` | The format, when the file name does not end in it. |
| `--palette <name>` | The colours: `dark_ic` (the default), `light_cad` or `paper`. |
| `--width <px>`, `--height <px>` | The size, 800 by 600 unless set, at most 8192. |
| `--padding <px>` | The space around the drawing, 32 unless set. |
| `--grid` | Draw the grid. |

Also: `--lib`, `--descend`.

### netlist

Write a SPICE, Verilog or VHDL netlist. Without `-o` it goes to the terminal. In the `my-amp` folder:

```sh
lunarschem-cli netlist designs/tb_amp.lsch -o tb_amp.spice
lunarschem-cli netlist designs/tb_amp.lsch --flat -o tb_amp_flat.spice
lunarschem-cli netlist designs/amp.lsch --lvs-netlist -o amp_lvs.spice
```

| Option | What it does |
| --- | --- |
| `--format spice\|verilog\|vhdl` | The language. Otherwise it follows the name of the output file (`.v`, `.sv`, `.vhd`, `.vhdl`), and is SPICE for any other. |
| `--flat` | SPICE: write one flat netlist with no subcircuits. Verilog and VHDL: write only the top module. |
| `--top-is-subckt` | Wrap the top sheet in a `.subckt`. |
| `--uppercase-subckt` | Write `.SUBCKT` and `.ENDS` in capitals. |
| `--no-spiceprefix` | Leave out the parts' `spiceprefix`, such as the `X` before a PDK transistor. |
| `--lvs-netlist` | Write a netlist for layout-versus-schematic checks: the top sheet is a `.subckt`, and devices have only the sizes that are compared. |
| `--lvs-ignore` | Apply the parts' `lvs_ignore` properties. |
| `--simulator <name>` | The simulator that scripts in part properties see, such as `sim_is_xyce`. The default is ngspice. |
| `--verilog-2001`, `--verilog-1995` | The style of Verilog ports. 2001 is the default. |
| `--bitblast` | Verilog: always write a bus with its range, such as `N[3:0]` and not `N`. |
| `--split-files` | Verilog and VHDL: write each module to a file of its own. `-o` is then a folder. |
| `--strict` | Stop when a script in a part's properties fails, instead of warning. |

Also: `--lib`, `--descend`, `--rcfile`, `--project`, `--no-rcfile`, `--json`.

### erc

Run the electrical rules check: shorted nets, inputs that nothing drives, floating nets, missing symbols, buses of
different widths and nets with more than one driver. In the `my-amp` folder:

```sh
lunarschem-cli erc designs/tb_amp.lsch --hierarchy
lunarschem-cli erc designs/amp.lsch --check-grid 10 --strict
```

| Option | What it does |
| --- | --- |
| `--hierarchy` | Check every sheet below this one too. |
| `--check-grid <step>` | Also list anything that is off this grid. It is only a note and does not fail the check. |
| `--strict` | Fail on warnings too, and count a net with several drivers as an error. |

Also: `--lib`, `--descend`, `--rcfile`, `--project`, `--no-rcfile`, `--json`.

### export

Convert between LunarSchem's own format and xschem's, for schematics and symbols. In the `my-amp` folder:

```sh
lunarschem-cli export designs/amp.lsch -o amp.sch
lunarschem-cli export amp.sch -o amp_again.lsch
lunarschem-cli export designs/tb_amp.lsch -o amp_xschem --format xschem-project
```

| Option | What it does |
| --- | --- |
| `-o <file>` | The file to write, or the folder for `xschem-project`. Needed. |
| `--format native\|xschem` | The format. Otherwise it follows the file name: `.sch` and `.sym` are xschem's. |
| `--format xschem-project` | Write the [whole design](/guides/xschem/#export-a-design-for-xschem) with its symbols and subcircuits into a new or empty folder. |

Also: `--lib`, `--descend`, `--json`.

### make-symbol

Make a symbol for a schematic from its pins, so you can use it as a subcircuit. Without `-o` it goes to the
terminal. In the `my-amp` folder:

```sh
lunarschem-cli make-symbol designs/amp.lsch -o amp_new.lsym
lunarschem-cli make-symbol designs/amp.lsch -o amp_wide.sym --layout power-tb --width 200
```

| Option | What it does |
| --- | --- |
| `--layout classic` | Inputs on the left, outputs on the right. The default. |
| `--layout power-tb` | Also put supply pins at the top and bottom. |
| `--width <n>` | The width of the body, at least 40. It fits the pin names unless set. |
| `--spacing <n>` | The space between pins, 20 unless set, at least 10. |
| `--format native\|xschem` | The format, when the file name does not say it. |
| `--no-preserve-props` | When the symbol file is there already, its properties are kept. This option starts them afresh. |

Also: `--lib`, `--descend`, `--json`.

### lib

List, search and look at symbols: LunarSchem's own parts, those of the PDKs it finds, those of the workspace, and the
folders you name with `--lib`.

```sh
lunarschem-cli lib list --kind builtin --category sources
lunarschem-cli lib search nmos --kind pdk --limit 10
lunarschem-cli lib inspect devices/res.sym --png res.png
```

| Command | What it does |
| --- | --- |
| `lib list` | List symbols, 200 unless `--limit` says otherwise. |
| `lib search <text>` | Find symbols by name or description, 50 unless `--limit` says otherwise. |
| `lib inspect <id>` | Show one symbol's description, pins and netlist format. |
| `lib add <dir>` | Add a folder to the workspace's libraries; see [lib add](/reference/cli-workspaces/#lib-add). |

| Option | What it does |
| --- | --- |
| `--kind project\|pdk\|user\|builtin` | Only symbols of the workspace, of a PDK, of your other folders, or of LunarSchem. |
| `--library <name>`, `--category <name>` | Only this library or category, as the list shows them in `[library/category]`. |
| `--limit <n>` | How many to list, at most 1000 for `list` and 200 for `search`. |
| `--png <file>` | For `inspect`: save a picture of the symbol. |
| `--palette <name>` | The picture's colours, as for [render](#render). |

Also: `--lib`, `--json`.

### exec

Run any [command](/reference/commands/) on a file, then save, draw or netlist the result. Put the command's settings
after its name, as JSON. In the folder of `inverter.lsch`:

```sh
lunarschem-cli exec inverter.lsch --cmd erc.run --json
lunarschem-cli exec inverter.lsch --cmd sch.instance.place '{"symbol": "devices/res.sym", "name": "R1"}' -o inverter2.lsch
```

Several edits can go in a file. Save this as `edits.json`:

```json
[
  { "id": "sch.instance.place", "params": { "symbol": "devices/res.sym", "pos": [0, 0], "name": "R1", "props": { "value": "10k" } } },
  { "id": "sch.instance.place", "params": { "symbol": "devices/capa.sym", "pos": [100, 0], "name": "C1", "props": { "value": "1n" } } },
  { "id": "sch.wire.add", "params": { "a": "R1:2", "b": "C1:1" } }
]
```

```sh
lunarschem-cli exec --new --batch edits.json -o rc.lsch --render rc.svg --netlist rc.spice
```

| Option | What it does |
| --- | --- |
| `--new` | Start with an empty schematic instead of a file. `--name <name>` names it. |
| `--cmd <id> [<json>]` | Run this command. Repeat it for more; they run in order. |
| `--batch <file>` | Run a list of commands from a JSON file as one undo step: all of them, or none when one fails. `--batch -` reads the list from standard input. |
| `--batch-label <label>` | The name of that undo step. |
| `-o <file>` | Save the top sheet. Without it, the file is not changed. |
| `--format native\|xschem` | The format of `-o`, when the file name does not say it. |
| `--render <file>` | Draw the result. `--palette`, `--width`, `--height`, `--padding` and `--grid` are those of [render](#render). |
| `--netlist <file>` | Write a SPICE netlist of the result. `--flat`, `--top-is-subckt`, `--uppercase-subckt` and `--no-spiceprefix` are those of [netlist](#netlist). |

Also: `--lib`, `--descend`, `--json`. What the commands answer is printed only with `--json`.

## Simulation

### sim

Simulate a schematic or a SPICE file (`.cir`, `.spice`, `.sp` or `.net`) with ngspice, or open results from a
`.raw` file. Without an analysis option it runs the one on the schematic, or an operating point when there is none.
In the folder of `inverter.lsch`:

```sh
lunarschem-cli sim inverter.lsch --op --op-summary
lunarschem-cli sim inverter.lsch --tran 0.02n 20n --signal "v(in)" --signal "v(out)" --plot step.svg --raw-out step.raw
lunarschem-cli sim inverter.lsch --tran 0.02n 20n --measure "v(out)"
lunarschem-cli sim inverter.lsch --dc V2 0 1.8 0.01 --signal "v(out)" --plot transfer.png
lunarschem-cli sim inverter.lsch --ac dec 20 1 1G --signal "v(out)" --plot bode.svg
lunarschem-cli sim --raw step.raw --signal "v(out)" --plot again.svg
```

And in the `my-amp` folder, first at two corners, then with the wires of the layout:

```sh
lunarschem-cli sim designs/tb_amp.lsch --corner tt:27:tt --corner ss:125:ss --signal "v(vout)" --plot corners.svg
lunarschem-cli sim designs/tb_amp.lsch --circuit both --signal "v(vout)" --plot both.svg
```

**What to run**

| Option | What it does |
| --- | --- |
| `--op` | Operating point. |
| `--tran <step> <stop> [start]` | Transient. |
| `--ac <dec\|oct\|lin> <points> <f0> <f1>` | AC sweep. |
| `--dc <source> <start> <stop> <step>` | DC sweep of a source, by the source's name, such as `V2`. |
| `--corner <name>` | Run the workspace's corner of that name. Repeat it for more corners. |
| `--corner <name>:<temp>[:<section>]` | Run a corner of your own: a name, a temperature in °C, and a section of the model library. With the name of one of the workspace's corners, what you leave out comes from that corner. |
| `--timeout <secs>` | Stop a run that takes longer. 300 unless set, 3600 at most. |
| `--no-currents` | Save node voltages only, which makes large runs smaller. |
| `--spiceinit <file>` | Use this ngspice start-up file. The PDK's own is used otherwise. |
| `--ngspice <file>` | Use this ngspice. The same as `--tool ngspice=<file>`. |

**What to get**

| Option | What it does |
| --- | --- |
| `--plot <file.svg\|png>` | Save a plot. |
| `--signal <name>` | A signal to plot. Repeat it for more. All are plotted unless you name some. |
| `--theme <name>` | The plot's colours: `dark` (the default), `light`, `paper`, `warm`, `warm_light`, `high_contrast_dark`, `high_contrast_light`, `colorblind_dark` or `colorblind_light`. |
| `--width <px>`, `--height <px>` | The plot's size, 800 by 500 unless set. |
| `--measure <signal>` | Measure a signal, such as its minimum, maximum, rise time, overshoot and settling. The name of a `.meas` in the schematic works too. Repeat it for more. |
| `--op-summary` | List the operating point, sorted into voltages and currents. |
| `--raw-out <file>` | Keep ngspice's raw results. |
| `--deck-out <file>` | Keep the netlist that was simulated. |

A run with several corners, or with `--circuit both`, writes one `--raw-out` and `--deck-out` file for each, with the
corner's name added: `step_tt.raw`.

**Results that are there already**

| Option | What it does |
| --- | --- |
| `--raw <file>` | Open these results instead of simulating. |
| `--overlay-raw <file>` | Draw another run's results on the same plot. Repeat it for more. |
| `--signals <a,b,...>` | Read only these signals from a `.raw` file. |
| `--max-points <n>` | Read at most this many points for each signal of a `.raw` file. |

**Wires of the layout.** See
[Simulate with the layout's wires](/guides/layout/#simulate-with-the-layouts-wires).

| Option | What it does |
| --- | --- |
| `--circuit schematic\|layout\|both` | Simulate the circuit as drawn (the default), with its cells taken from their layouts, or both. `both` cannot be combined with `--corner`. |
| `--cells <a,b,...>` | The cells to take from their layout. All that have one unless set. |
| `--layout <[cell=]file>` | Use this layout file. Repeat it for more cells. |
| `--resistance` | Extract the wires' resistance as well as capacitance. |
| `--port <layout=schematic>` | Match a layout pin to a schematic pin with another name. Repeat it for more. |
| `--pdk <name>` | The PDK the layouts are drawn for. |

Also: `--lib`, `--descend`, `--rcfile`, `--project`, `--no-rcfile`, `--json`.

### hdl

Work with Verilog and VHDL. See [Verilog and VHDL](/guides/digital/). In the `my-pwm` folder:

```sh
lunarschem-cli hdl sources
lunarschem-cli hdl lint
lunarschem-cli hdl sim --top tb_pwm --log pwm.log --dump-out pwm.fst
lunarschem-cli hdl test
lunarschem-cli hdl format rtl/pwm.v
lunarschem-cli hdl symbol --module counter --out counter.lsym
lunarschem-cli hdl draw --module counter --out counter.lsch
lunarschem-cli hdl layout --top counter --clock-port clk --clock-period 20 --pdk sky130A
```

| Command | What it does | Needs |
| --- | --- | --- |
| `hdl sources` | List the project's Verilog and VHDL files and their modules | |
| `hdl lint` | Compile the sources and list the problems | A simulator |
| `hdl sim` | Run a testbench and say whether it passed | A simulator |
| `hdl test [<name>]...` | Run every testbench of the project, or the ones you name, and say which pass | A simulator |
| `hdl format <file>...` | Lay Verilog files out. `--check` only says which files would change. | Verible |
| `hdl symbol` | Make a schematic symbol from a module's ports | |
| `hdl draw` | Draw a module as a schematic | Yosys |
| `hdl layout` | Make a layout from Verilog. See [Make a layout](/guides/digital/#make-a-layout). | LibreLane, a PDK |

`hdl sim` keeps the waveform only with `--dump-out`. Open the file in the app, or run the testbench
[there](/guides/digital/#test).

**Which files.** By default these are the `sources` under `[digital]` in the workspace file.
Name files, or patterns such as `"rtl/*.v"`, to use those instead. Files beside them are read too, so that included
files are found.

| Option | What it does |
| --- | --- |
| `--project <dir>` | The folder of the project. The default is the workspace of the current folder, or the nearest one above it when you name no files. |
| `--source <pattern>` | Another way to name a file or pattern. Repeat it for more. |
| `--include <dir>` | A folder for `` `include``. Repeat it for more. |
| `--define <name=value>` | Set a macro. Repeat it for more. |
| `--data <pattern>` | Files that the code reads, such as memory contents. Repeat it for more. |
| `--schematic <file>` | For `lint` and `sim`: compile this schematic's Verilog netlist with the sources. It works for a schematic made only of Verilog and VHDL blocks. |

**Running** (`lint`, `sim` and `test`):

| Option | What it does |
| --- | --- |
| `--top <name>` | The top module or entity. Needed when you name files in a workspace that sets another testbench. |
| `--simulator icarus\|verilator\|ghdl` | The simulator. Icarus Verilog is the default for Verilog, GHDL for VHDL. |
| `--standard 2001\|2005\|2012` | The Verilog standard. 2012 is SystemVerilog. |
| `--vhdl-standard 93\|02\|08` | The VHDL standard. 08 is the default. |
| `--end <secs>` | Stop the simulated time here, such as `1e-6`. |
| `--timeout <secs>` | Stop a run that takes longer. 60 unless set, 1800 at most. |
| `--dump-out <file.fst\|file.vcd>` | For `sim`: keep the waveform. |
| `--dump fst\|vcd` | The waveform format that the run uses, when the name after `--dump-out` does not say it. |
| `--max-dump-bytes <n>` | Stop when the waveform gets larger than this. 256 MB unless set. |
| `--trusted` | Allow code that runs programs or reaches [outside the project](/guides/digital/#safety). |
| `--log <file>` | For `lint` and `sim`: keep the simulator's own log, with what `$display` printed. |

**Making a file** (`symbol` and `draw`):

| Option | What it does |
| --- | --- |
| `--module <name>` | The module. Needed for `symbol`. |
| `--out <file>` | The file to write. `<module>.lsym` or `<module>.lsch` in the project folder unless set. |
| `--force` | Write over a file that is there. |

**Making a layout** (`layout`), which reads the same settings from `[digital.layout]` in the
[workspace file](/guides/digital/#settings):

| Option | What it does |
| --- | --- |
| `--top <name>` | The module to lay out. |
| `--clock-port <name>`, `--clock-period <ns>` | The clock, and how fast it must be. |
| `--utilization <percent>` | How full the area may be, 1 to 95. 45 unless set. |
| `--pdk <name>`, `--pdk-root <dir>`, `--cell-library <name>` | The process and its standard cells. |
| `--out <dir>` | Where the results go. `layout/<module>` unless set. |
| `--container`, `--no-container` | Always or never use LibreLane's container. Without them it is used when the tools are not installed. |
| `--timeout <secs>` | Stop a run that takes longer. Two hours unless set. |
| `--trusted` | As above. |

All but `format` have `--json`.

### serve

Use LunarSchem in a web browser, on this or another device, with the files, libraries, PDKs and tools of this
computer. In the folder that holds `my-amp`:

```sh
lunarschem-cli serve my-amp
lunarschem-cli serve my-amp --host 0.0.0.0 --port 8080
```

It prints a link. Open it on the device you want to work on. Files you save go into the folder on this
computer, and simulations and layout checks run here. Without a folder name, it serves the current folder.
To stop, press <kbd>Ctrl</kbd>+<kbd>C</kbd>.

| Option | What it does |
| --- | --- |
| `--host <ip>` | The address to listen on. The default, `127.0.0.1`, is this computer only. Use this computer's address on your network or VPN for other devices, or `0.0.0.0` for every network it is on. |
| `--port <n>` | The port. The default is 17411. |
| `--token <key>` | Your own key of 16 or more letters, digits, `-` or `_`, so that the link stays the same. Otherwise each start makes a new one. The `LUNARSCHEM_SERVE_TOKEN` variable does the same. |
| `--lib <dir>` | Add a folder of symbols. Repeat it for more folders. |
| `--timeout <s>` | Stop a simulation after this many seconds. 300 unless set. |
| `--trust-hdl` | Allow digital runs that start programs from the folder. |
| `--web-dir <dir>` | The folder of the web app. Only needed when you built LunarSchem yourself: the downloads bring it along. The `LUNARSCHEM_WEB_DIR` variable does the same. |
| `--json` | Print the address and key as JSON. |

:::caution
Whoever has the link can change the files in the folder and run its tools. Share it only with people you trust, and do
not open the port to the internet.
:::

`serve` uses plain HTTP. On another device, everyone on the same network could read what is sent, the key included,
unless a VPN encrypts it. Browsers also turn off some features without HTTPS, such as installing the web app. For
HTTPS, put an [HTTPS proxy](#use-the-bridge-from-another-device) in front of it.

When a file was changed by another program since you opened it, LunarSchem asks before it saves over it. Python scripts
and making a layout from Verilog need the desktop app or the command line.

### sim-bridge

Lets the web app run simulations and [layout checks](/guides/layout/) on your own computer, with your
installed ngspice, OpenVAF, Verilog and VHDL simulators, Magic, KLayout, Netgen and PDKs, instead of the copy of ngspice inside the browser. It listens
only on your own machine, on port 17410 by default, answers only the LunarSchem web app, and needs
a token. Without `--token` it makes one and prints it.

```sh
lunarschem-cli sim-bridge
lunarschem-cli sim-bridge --token my-own-long-token --port 17420
```

Then pick **Local Bridge (sim-bridge)** in the web app's **Preferences > Simulation** and enter the
token. **Test Health** shows whether the bridge answers and the token is right. To stop the bridge, press
<kbd>Ctrl</kbd>+<kbd>C</kbd>.

| Option | What it does |
| --- | --- |
| `--port <n>` | The port to listen on. |
| `--token <tok>` | The token the web app must send. |
| `--allow-origin <origin>` | Also answer this web address, such as your own copy of the web app. Repeat it for more. |
| `--sandbox-includes <dir>` | Let netlists include files only from this folder. Repeat it for more. |
| `--ngspice <file>`, `--openvaf <file>` | The programs to run. |
| `--osdi-cache <dir>` | Where compiled Verilog-A models are kept. |
| `--trust-hdl` | Allow Verilog and VHDL code that runs programs or reaches outside the run. |
| `--timeout <secs>` | The longest a job may take, 300 seconds unless set. A simulation follows **Timeout (ms)** in the web app. |
| `--json` | Print the address, the token and the tools found as JSON. |

#### Use the bridge from another device

The bridge listens only on its own computer. To reach it from a phone or another computer, put
something you control in front of it:

1. Run an HTTPS proxy, or a private network that offers HTTPS, on the computer of the bridge and let
   it pass requests on to `127.0.0.1:17410`. With the open-source proxy Caddy:

   ```text
   bridge.example.org {
     reverse_proxy 127.0.0.1:17410
   }
   ```

2. In the web app's **Preferences > Simulation**, enter that address as **Bridge URL**, and
   the token. The address has to start with `https://`.
3. If you serve your own copy of the web app, start the bridge with
   `--allow-origin https://your-address`.

Whoever has the address and the token can run the tools on that computer. Use a long token, do not
share it, prefer a private network over the open internet, and leave `--trust-hdl` off.

## Layout checks

[Draw and check a layout](/guides/layout/) explains each check.

### layout

Look at a layout without opening a layout tool: GDSII (`.gds`, `.gds.gz`), Magic (`.mag`), DEF or LEF. In the
`my-amp` folder:

```sh
lunarschem-cli layout inspect designs/amp.gds
lunarschem-cli layout render designs/amp.gds -o amp.png
lunarschem-cli layout render designs/amp.gds -o met1.svg --layer met1.drawing --view 0,0,5,5
```

`inspect` prints the cell's size and its layers. `render` draws the cell.

| Option | What it does |
| --- | --- |
| `--cell <name>` | The cell to look at. The top cell unless set. |
| `--pdk <name>`, `--pdk-root <dir>` | The PDK for the layer names and colours. It is found from the layout unless set. |
| `--layer-properties <file.lyp>` | Use the layer names and colours of this KLayout file. |
| `--cells` | For `inspect`: list every cell in the file. |
| `--json` | For `inspect`: print the result as JSON. |
| `-o <out.png\|out.svg>` | For `render`: the picture to write. Needed. |
| `--view <x0,y0,x1,y1>` | For `render`: the area to draw, in micrometres. |
| `--layer <name>` | For `render`: draw only this layer, by a name that `inspect` prints, such as `met1.drawing`. Repeat it for more. |
| `--width <px>`, `--height <px>` | For `render`: the size, 1200 by 900 unless set. |

### drc, lvs and pex

In the `my-amp` folder:

```sh
lunarschem-cli drc designs/amp.gds --pdk sky130A
lunarschem-cli drc designs/amp.gds --pdk sky130A --tool magic --render drc.png
lunarschem-cli lvs designs/amp.gds designs/amp.lsch --pdk sky130A
lunarschem-cli pex designs/amp.gds --pdk sky130A -o amp_pex.spice
lunarschem-cli pex designs/amp.gds --pdk sky130A --testbench designs/tb_amp.lsch --tran 1n,500n --signals "v(vout)" --plot before_after.svg
```

They read `.gds` and `.mag` files. Options for all three:

| Option | What it does |
| --- | --- |
| `--pdk <name>` | The PDK to use, such as `sky130A`. The default is the PDK of the workspace, then the `PDK` variable, then the PDK that fits the layout when only one does. |
| `--pdk-root <dir>` | The folder that holds your PDKs. The default is `PDK_ROOT`, or [where LunarSchem finds them](/toolchains/finding-tools/#the-usual-install-folders). |
| `--cell <name>` | The layout cell to check. The top cell unless set. |
| `--timeout <secs>` | Stop a tool that takes longer. 600 unless set, 21600 at most. |
| `--log <file>` | Keep the tool's own log. |
| `--json` | Print the full report as JSON. |

`drc <layout>`:

| Option | What it does |
| --- | --- |
| `--tool klayout\|magic` | The tool. KLayout for `.gds` and Magic for `.mag` by default. KLayout cannot check `.mag` files. |
| `--deck <file>` | A KLayout rule deck instead of the PDK's. |
| `--deck-option <name=value>` | A setting for the KLayout deck, such as `feol=false` for SKY130. Repeat it for more. |
| `--max-markers <n>` | Most violations to list with `--json`, 200 unless set. All are counted. |
| `--render <file.svg\|png>` | Draw the layout with the violations marked. |

`lvs <layout> <schematic or netlist>`:

| Option | What it does |
| --- | --- |
| `--tool netgen\|klayout` | Magic and Netgen (the default), or the PDK's KLayout LVS deck, which needs a `.gds` file. |
| `--schematic-cell <name>` | The schematic's cell, when its name differs from the layout's, or when you name a testbench. Use the testbench when only its supply symbol makes a net such as `VDD` global. |
| `--include <file.spice>` | More SPICE files with subcircuits the netlist uses. Repeat it for more. |
| `--black-box <cell>` | Accept that this cell has no circuit in any file and only its pins are compared. Repeat it for more. |
| `--deck-option <name=value>` | A setting for the KLayout deck. |
| `--max-differences <n>` | Most differences to list, 100 unless set. |
| `--layout-netlist <out.spice>` | Keep the netlist found in the layout. |
| `--lib <dir>`, `--rcfile <file>` | Libraries and `xschemrc` for the schematic. |

`--pdk` must name the PDK that the schematic is drawn for: the one of its workspace, or else the one of the `PDK` variable.

`pex <layout>`:

| Option | What it does |
| --- | --- |
| `-o <out.spice>` | Write the netlist with the layout's wires. |
| `--resistance` | Extract the wires' resistance as well as capacitance. |
| `--testbench <tb.lsch\|tb.spice>` | Simulate this testbench with and without the layout's wires. The rest of this table needs it. |
| `--tran <step,stop>` | The transient run, instead of the testbench's own analysis. |
| `--signals <a,b,...>` | The signals to compare. |
| `--plot <out.png\|out.svg>` | Plot both runs. |
| `--port <layout=schematic>` | Match a layout pin to a testbench pin with another name. Repeat it for more. |
| `--lib <dir>`, `--rcfile <file>` | Libraries and `xschemrc` for the testbench. |

## Workspaces

`new`, `init`, `check`, `doctor`, `tools`, `config`, `pdk use`, `lib add`, `list`, `test`, `clean`, `lock`, `watch` and
`completions` have a page of their own: [Command line for workspaces](/reference/cli-workspaces/).

## Agents and other programs

### mcp

Run LunarSchem as an MCP server for an AI agent. See [Use your own AI agent](/guides/agents/) and the
[tools it gets](/reference/mcp-tools/).

```sh
lunarschem-cli mcp
lunarschem-cli mcp --open inverter.lsch
lunarschem-cli mcp --connect
lunarschem-cli mcp --connect --assistant
```

| Option | What it does |
| --- | --- |
| `--open <file>` | Work on this file. `mcp <file>` does the same. Without a file, the agent opens files itself, and the workspace of the current folder is used. |
| `--connect` | Work on the schematic open in the desktop app. |
| `--connect-session <file>` | Like `--connect`, with the app's session file. |
| `--addr <host:port> --token <token>` | Like `--connect`, with the app's address and token. |
| `--assistant` | Hold the agent to the [same limits](/guides/agents/#what-the-assistant-cannot-do) as the built-in assistant. |

With `--open` also `--lib` and `--descend`.

### connect

Send one [command](/reference/commands/) to the desktop app that is running, and print its answer.

```sh
lunarschem-cli connect --ping
lunarschem-cli connect net.list
lunarschem-cli connect sch.wire.add '{"a": [0, 0], "b": [100, 0]}'
```

| Option | What it does |
| --- | --- |
| `--ping` | Only ask whether the app is there. |
| `<command> [<json>]` | The command to run, and its settings. |
| `--session <file>` | The app's session file. |
| `--addr <host:port> --token <token>` | The app's address and token, which are in its session file. |

`connect` and `mcp --connect` find the app by themselves, so the last two are only needed for an app that was started
with `lunarschem-desktop --control-session <file>`.

### rpc

Run a LunarSchem session that other programs drive. It reads JSON-RPC 2.0 requests from standard input, one to a line,
and writes one answer to a line. The [Python package](/guides/python/) uses it. In the folder of `inverter.lsch`:

```sh
echo '{"jsonrpc": "2.0", "id": 1, "method": "execute", "params": {"id": "net.list"}}' | lunarschem-cli rpc --open inverter.lsch
```

| Method | What it does |
| --- | --- |
| `ping` | Answers with the version. |
| `execute` | Runs the [command](/reference/commands/) in `params.id`, with the settings in `params.params`. |
| `shutdown` | Ends the session. So does the end of the input. |

| Option | What it does |
| --- | --- |
| `--open <file>` | Start with this file. |
| `--new`, `--name <name>` | Start with an empty schematic, and name it. |

Also: `--lib`, `--descend`, `--rcfile`, `--project`, `--no-rcfile`.

## Environment variables

[How LunarSchem finds tools](/toolchains/finding-tools/#environment-variables) lists the variables that name programs
and PDKs. The command line reads these too:

| Variable | What it does |
| --- | --- |
| `PDK` | The PDK for designs whose workspace names none, and for files outside a workspace. |
| `XSCHEM_LIBRARY_PATH` | More folders with symbols, as in xschem. |
| `LUNARSCHEM_SERVE_TOKEN`, `LUNARSCHEM_WEB_DIR` | The key and the web app's folder for [serve](#serve). |
| `LUNARSCHEM_HDL_CACHE` | Where compiled Verilog and VHDL are kept. |
| `LUNARSCHEM_OSDI_CACHE`, `LUNARSCHEM_XSPICE_CACHE` | Where compiled Verilog-A and C models are kept. |
| `LUNARSCHEM_LAYOUT_CACHE` | Where the runs of `hdl layout` are kept. |
| `LUNARSCHEM_FULL_MODELS=1` | Give ngspice the PDK's whole model files, not only the parts a circuit uses. This is much slower; use it when you suspect that a model is missing. |
