---
title: Command line
description: The lunarschem-cli tool renders, netlists, checks, converts and simulates schematics, runs layout checks and digital simulations, and manages workspaces without opening the app.
---

`lunarschem-cli` does everything the app does, without a window. Use it in scripts, in continuous
integration, or to let an agent drive LunarSchem. It comes with every download; see the install
page for your system to put it on your `PATH`.

```sh
lunarschem-cli help
```

Options that most design commands share:

| Option | What it does |
| --- | --- |
| `--lib <dir>` | Add a folder of symbols. Repeat it for more folders. |
| `--descend <inst>` | Work on a subcircuit instead of the top sheet, by instance name. Repeat it to go deeper. |
| `--rcfile <path>` | Read this `xschemrc` for libraries and settings. |
| `--project <path>` | The project folder. |
| `--no-rcfile` | Ignore any `xschemrc`. |
| `--json` | Print the result as JSON instead of text. |

Two options work with every command:

| Option | What it does |
| --- | --- |
| `--workspace <dir>` | Use this [workspace](/guides/workspaces/) instead of the one found from the input file. |
| `--tool <name>=<path>` | Use this program or folder for one run, such as `--tool ngspice=/opt/ngspice/bin/ngspice`. See [Toolchains](/toolchains/finding-tools/) for the names. |

## Design commands

### render

Draw a schematic or symbol to an SVG or PNG file.

```sh
lunarschem-cli render amp.sch -o amp.svg
lunarschem-cli render amp.sch -o amp.png --palette paper --width 1600 --grid
```

`--palette` picks the colours: `dark_ic`, `light_cad` or `paper`. `--width`, `--height` and
`--padding` set the size; `--format svg|png` overrides the file extension.

### netlist

Write a SPICE, Verilog or VHDL netlist.

```sh
lunarschem-cli netlist amp.sch -o amp.spice
lunarschem-cli netlist top.sch --flat -o top_flat.spice
lunarschem-cli netlist counter.sch --format verilog -o counter.v
```

| Option | What it does |
| --- | --- |
| `--format spice\|verilog\|vhdl` | The netlist language. SPICE is the default. |
| `--flat` | Write one flat netlist with no subcircuits. |
| `--top-is-subckt` | Wrap the top sheet in a subcircuit. |
| `--uppercase-subckt` | Write subcircuit names in upper case. |
| `--no-spiceprefix` | Leave out the parts' `spiceprefix`. |
| `--lvs-netlist` | Write a netlist meant for layout-versus-schematic checks. |
| `--lvs-ignore` | Apply the parts' `lvs_ignore` properties. |
| `--verilog-1995` / `--verilog-2001` | The Verilog dialect. |
| `--bitblast` | Write each bit of a bus as its own signal (Verilog). |
| `--split-files` | Write each module to a file of its own (Verilog and VHDL). |
| `--strict` | Stop on problems instead of warning. |

### erc

Run the electrical rules check: shorted nets, inputs that nothing drives, and nets with more than
one driver.

```sh
lunarschem-cli erc amp.sch --hierarchy
```

`--hierarchy` checks every sheet below the top one too, and `--check-grid <step>` reports anything
off the grid. With `--strict`, warnings fail the check as well.

### export

Convert between LunarSchem's own format and xschem's.

```sh
lunarschem-cli export amp.sch -o amp.lsch --format native
lunarschem-cli export amp.lsch -o amp.sch --format xschem
lunarschem-cli export amp.lsch -o amp_xschem --format xschem-project
```

`xschem-project` writes the [whole design](/guides/xschem/#export-a-design-for-xschem) into a new or
empty folder.

### make-symbol

Make a symbol for a schematic from its pins, so you can use it as a subcircuit.

```sh
lunarschem-cli make-symbol opamp.sch -o opamp.sym
```

`--layout classic` puts inputs on the left and outputs on the right; `--layout power-tb` also puts
supply pins on the top and bottom. `--width` and `--spacing` set the size, and
`--no-preserve-props` leaves out the schematic's properties.

### lib

List, search and look at the parts in your symbol libraries.

```sh
lunarschem-cli lib list --lib ~/pdk/symbols
lunarschem-cli lib search nmos --kind pdk
lunarschem-cli lib inspect devices/res.sym --png res.png
```

`--kind` is one of `project`, `pdk`, `user` and `builtin`; `--library`, `--category` and
`--limit` narrow the list.

### exec

Run any [command](/reference/commands/) on a file, then save, render or netlist the result.

```sh
lunarschem-cli exec amp.lsch --cmd erc.run --json
lunarschem-cli exec --new --batch edits.json -o new.lsch --render new.svg
```

`--batch <file>` runs a list of commands from a JSON file as one undo step, and `--batch -` reads
it from standard input. `--batch-label <label>` names that step in the History panel. `--netlist <out>` writes a netlist of the result.

## Simulation

### sim

Simulate a schematic with ngspice, or open results from a `.raw` file.

```sh
lunarschem-cli sim amp.sch --op --op-summary
lunarschem-cli sim amp.sch --tran 1n 2u --signal "v(out)" --plot step.svg
lunarschem-cli sim amp.sch --ac dec 20 1 1G --raw-out amp.raw
lunarschem-cli sim amp.sch --tran 1n 2u --measure "v(out)" --json
lunarschem-cli sim --raw amp.raw --signal "v(out)" --plot bode.svg
lunarschem-cli sim tb_amp.sch --tran 1n 2u --circuit both --pdk sky130A --plot both.svg
```

| Option | What it does |
| --- | --- |
| `--op` | Operating point; `--op-summary` prints it as a table |
| `--tran <step> <stop> [start]` | Transient |
| `--ac <dec\|oct\|lin> <points> <f0> <f1>` | AC sweep |
| `--dc <source> <start> <stop> <step>` | DC sweep |
| `--corner <name[:temp[:section]]>` | Add a corner. A name alone means the workspace's corner of that name. Repeat it for more. |
| `--spiceinit <path>` | Use this ngspice start-up file, such as a PDK's. |
| `--signal <name>` | A signal to plot or print. Repeat it for more, or give a list with `--signals a,b`. |
| `--measure <signal>` | Report measurements of a signal, such as its minimum, maximum, rise time, overshoot and settling. Repeat it for more signals. |
| `--plot <file.svg\|png>` | Save a plot of the signals. |
| `--raw-out <file>` | Keep ngspice's raw results. |
| `--deck-out <file>` | Keep the netlist that was simulated. |
| `--overlay-raw <file>` | Draw another run's results on the same plot. |
| `--max-points <N>` | Most points per signal to read from a large `.raw` file. |
| `--no-currents` | Save node voltages only, which makes large runs smaller. |
| `--timeout <secs>` | Stop a run that takes longer. 300 unless set, 3600 at most. |
| `--circuit schematic\|layout\|both` | Simulate the circuit as drawn (the default), with its cells taken from their layouts, or both. See [Simulate with the layout's wires](/guides/layout/#simulate-with-the-layouts-wires). |
| `--cells <a,b,...>` | With `--circuit`: the cells to take from their layout. All that have one unless set. |
| `--layout <[cell=]file>` | With `--circuit`: use this layout file. Repeat it for more cells. |
| `--resistance` | With `--circuit`: extract the wires' resistance as well as capacitance. |
| `--port <layout=schematic>` | With `--circuit`: match a layout pin to a schematic net with another name. Repeat it for more. |
| `--pdk <name>` | With `--circuit`: the PDK the layouts are drawn for. |

### hdl

Work with Verilog and VHDL. See [Verilog and VHDL](/guides/digital/).

```sh
lunarschem-cli hdl sources
lunarschem-cli hdl lint counter.v
lunarschem-cli hdl sim tb_counter.v counter.v --dump fst --end 1e-6
lunarschem-cli hdl symbol --module counter counter.v --out counter.lsym
lunarschem-cli hdl test
lunarschem-cli hdl layout --top counter --clock-port clk --clock-period 20 --pdk sky130A
```

| Subcommand | What it does |
| --- | --- |
| `sources` | List the project's Verilog and VHDL files |
| `lint` | Compile the sources and list the problems |
| `sim` | Run a testbench and write its waveform |
| `test` | Run every testbench of the project, or the ones you name, and say which pass |
| `format` | Lay Verilog files out with Verible. `--check` only says which files would change. |
| `symbol` | Make a schematic symbol from a module's ports |
| `draw` | Draw a module as a schematic, with Yosys |
| `layout` | Make a layout from Verilog with LibreLane. See [Make a layout](/guides/digital/#make-a-layout). |

| Option | What it does |
| --- | --- |
| `--simulator icarus\|verilator\|ghdl` | The simulator. Icarus Verilog is the default for Verilog. |
| `--top <name>` | The top module or entity. |
| `--source <pattern>`, `--include <dir>`, `--define <name=value>` | Sources, include folders and defines. |
| `--standard 2001\|2005\|2012` | The Verilog standard. |
| `--vhdl-standard 93\|02\|08` | The VHDL standard. |
| `--dump fst\|vcd` | The waveform format. |
| `--end <secs>` | How long to run. |
| `--schematic <file.sch>` | Compile the schematic's Verilog and VHDL blocks with the sources. |
| `--data <pattern>` | Files that the code reads, such as memory contents. |
| `--max-dump-bytes <N>` | Stop when the waveform file gets larger than this. |
| `--force` | For `symbol` and `draw`: write over a file that is there. |
| `--trusted` | Allow code that runs programs or reaches outside the project. |
| `--log <file>` | Keep the simulator's own log. |

For `layout`, which reads the same settings from `[digital.layout]` in the
[workspace file](/guides/digital/#settings):

| Option | What it does |
| --- | --- |
| `--clock-port <name>`, `--clock-period <ns>` | The clock, and how fast it must be. |
| `--utilization <percent>` | How full the area may be. |
| `--pdk <name>`, `--pdk-root <dir>`, `--cell-library <name>` | The process and its standard cells. |
| `--out <dir>` | Where the results go. `layout/<module>` unless set. |
| `--container`, `--no-container` | Always or never use LibreLane's container. |

`test` and `layout` exit non-zero when a test fails or the layout has problems.

### serve

Use LunarSchem in a web browser, on this or another device, with the files, libraries, PDKs and tools of this
computer.

```sh
lunarschem-cli serve my-chip
lunarschem-cli serve my-chip --host 192.168.1.20 --port 8080
```

It prints a link. Open it on the device you want to work on. Files you save go into the folder on this
computer, and simulations and layout checks run here. Without a folder name, it serves the current folder.
To stop, press <kbd>Ctrl</kbd>+<kbd>C</kbd>.

| Option | What it does |
| --- | --- |
| `--host <ip>` | The address to listen on. The default, `127.0.0.1`, is this computer only. Use this computer's address on your network or VPN for other devices, or `0.0.0.0` for every network it is on. |
| `--port <n>` | The port. The default is 17411. |
| `--token <key>` | Your own key of 16 or more characters, so that the link stays the same. Otherwise each start makes a new one. The `LUNARSCHEM_SERVE_TOKEN` variable does the same. |
| `--lib <dir>` | Add a folder of symbols. Repeat it for more folders. |
| `--timeout <s>` | Stop a simulation after this many seconds. |
| `--trust-hdl` | Allow digital runs that start programs from the folder. |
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
lunarschem-cli sim-bridge --token <token> --port 17410
```

Then pick **Local Bridge (sim-bridge)** in the web app's **Preferences > Simulation** and enter the
token. **Test Health** shows whether the bridge answers and the token is right.

| Option | What it does |
| --- | --- |
| `--port <N>` | The port to listen on. |
| `--token <tok>` | The token the web app must send. |
| `--allow-origin <origin>` | Also answer this web address, such as your own copy of the web app. |
| `--sandbox-includes <dir>` | A folder that netlists may include files from. Repeat it for more. |
| `--ngspice <bin>`, `--openvaf <bin>` | The programs to run. |
| `--osdi-cache <dir>` | Where compiled Verilog-A models are kept. |
| `--trust-hdl` | Allow Verilog and VHDL code that runs programs or reaches outside the run. |
| `--timeout <secs>` | The longest a Verilog, VHDL or Verilog-A job may take, 300 seconds unless set. A simulation follows **Timeout (ms)** in the web app. |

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

Look at a GDSII or Magic layout without opening a layout tool.

```sh
lunarschem-cli layout inspect inv.gds --pdk sky130A --cells
lunarschem-cli layout render inv.gds --pdk sky130A -o inv.png
```

| Option | What it does |
| --- | --- |
| `--cell <name>` | The cell to look at. |
| `--cells` | For `inspect`, list every cell in the file. |
| `--layer-properties <file.lyp>` | For `inspect`, use these layer names and colours. |
| `-o <out.png\|out.svg>` | For `render`, the picture to write. |
| `--view <x0,y0,x1,y1>` | For `render`, the area to draw. |
| `--layer <name>` | For `render`, draw only this layer. Repeat it for more. |
| `--width N`, `--height N` | For `render`, the picture's size. |

### drc, lvs and pex

```sh
lunarschem-cli drc inv.gds --pdk sky130A
lunarschem-cli lvs inv.gds inv.sch --pdk sky130A
lunarschem-cli pex inv.gds --pdk sky130A -o inv_pex.spice
```

Options for all three:

| Option | What it does |
| --- | --- |
| `--pdk <name>` | The PDK to use, such as `sky130A`. The default is the `PDK` variable. |
| `--pdk-root <dir>` | The folder that holds your PDKs. The default is `PDK_ROOT`. |
| `--cell <name>` | The layout cell to check. |
| `--timeout <secs>` | Stop a tool that takes longer. 600 unless set, 21600 at most. |
| `--log <file>` | Keep the tool's own log. |
| `--json` | Print the full report as JSON. |

`drc <file.gds|file.mag>`:

| Option | What it does |
| --- | --- |
| `--tool klayout\|magic` | The tool. KLayout for `.gds` and Magic for `.mag` by default. |
| `--deck <file>` | A KLayout rule deck instead of the PDK's. |
| `--deck-option <name=value>` | A setting for the KLayout deck. Repeat it for more. |
| `--max-markers <N>` | Most violations to list. |
| `--render <file.svg\|png>` | Draw the layout with the violations marked. |

`lvs <file.gds|file.mag> <design.sch|netlist.spice>`:

| Option | What it does |
| --- | --- |
| `--tool netgen\|klayout` | Magic and Netgen (the default), or the PDK's KLayout LVS deck. |
| `--schematic-cell <name>` | The schematic's cell, when its name differs from the layout's, or when you name a testbench. Use the testbench when only its supply symbol makes a net such as `VDD` global. |
| `--include <file.spice>` | More SPICE files with subcircuits the schematic uses. Repeat it for more. |
| `--black-box <cell>` | Compare this cell by its pins only. Repeat it for more. |
| `--deck-option <name=value>` | A setting for the KLayout deck. |
| `--max-differences <N>` | Most differences to list. |
| `--layout-netlist <out.spice>` | Keep the netlist found in the layout. |
| `--lib <dir>`, `--rcfile <file>` | Libraries and `xschemrc` for the schematic. |

`pex <file.gds|file.mag>`:

| Option | What it does |
| --- | --- |
| `-o <out.spice>` | Write the netlist with the layout's wires. |
| `--resistance` | Extract the wires' resistance as well as capacitance. |
| `--testbench <tb.sch\|tb.spice>` | Simulate this testbench with and without the layout's wires. |
| `--tran <step,stop>` | The transient run for the testbench. |
| `--signals <a,b,...>` | The signals to compare. |
| `--plot <out.png\|out.svg>` | Plot both runs. |
| `--port <layout=schematic>` | Match a layout pin to a testbench net with another name. Repeat it for more. |

All three exit with 0 for a clean result, 2 for violations or a mismatch, and 1 when the check did
not finish.

## Workspaces

See [Workspaces](/guides/workspaces/).

| Command | What it does |
| --- | --- |
| `new <dir> [--name <name>] [--kind analog\|digital\|mixed] [--pdk <name>]` | Make a new workspace folder. `--yaml` writes YAML; `--no-git`, `--no-ci` and `--no-hooks` leave those parts out. |
| `init [<dir>] [--force]` | Add a workspace file to an existing folder. `--force` replaces the one there. |
| `check` | Check the workspace's files and settings. Non-zero exit on errors. |
| `doctor [--fix [--yes]]` | Check this computer: tools, versions, and whether mixed analog and digital runs work. `--fix` offers safe fixes. |
| `tools [--versions]` | List the tool paths in use and where each came from. |
| `config list\|get\|set\|unset` | Read and change workspace settings. `--local` uses the local file. |
| `pdk use <name> [--corner <corner>] [--root <dir>]` | Set the workspace's PDK. |
| `lib add <dir>` | Add a symbol library folder. |
| `list` | List the testbenches, corners and members. |
| `test [<testbench>]... [--corner <name>] [--timeout <secs>] [--circuit schematic\|layout\|both]` | Simulate testbenches and check their limits. `--circuit` goes before the `circuit` in the workspace file. `--timeout` goes before the time limit in the workspace file. Non-zero exit when one fails. |
| `clean [--dry-run] [--hdl-cache]` | Remove generated output. |
| `lock [--check]` | Record the tool versions, or compare against the record. |
| `watch [check\|test] [--interval <secs>]` | Run `check` or `test` again when a file changes. `--interval` is how often it looks. |
| `completions <bash\|zsh\|fish>` | Print a shell completion script. |

## Agents and other programs

### mcp

Run LunarSchem as an MCP server for an AI agent. See [Use your own AI agent](/guides/agents/).

```sh
lunarschem-cli mcp --open amp.lsch
lunarschem-cli mcp --connect
lunarschem-cli mcp --connect --assistant
```

`--connect` works on the schematic open in the desktop app. `--assistant` holds the agent to the
same limits as the built-in assistant.

### rpc and connect

`rpc` runs a LunarSchem session that reads JSON-RPC commands from standard input, for your own
tools. `connect` sends one command to the desktop app that is already running.

```sh
lunarschem-cli connect --ping
lunarschem-cli connect net.list
```

Both `connect` and `mcp --connect` find the running app by themselves. To name one, give its session file with
`connect --session <file>` or `mcp --connect-session <file>`, or its address with `--addr <host:port> --token <token>`.
