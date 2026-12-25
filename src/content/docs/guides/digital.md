---
title: Verilog and VHDL
description: Write, check and test Verilog and VHDL, make a chip layout from Verilog, and use digital blocks in schematics and mixed simulations.
---

FerroSchem covers a digital design from the first line of code to a finished layout, and brings the
result together with analog circuits:

- **Write** Verilog and VHDL in tabs beside your schematics.
- **Test** it with testbenches in Verilog, VHDL or Python, and read the waveforms.
- **Make a layout** from Verilog.
- **Use a module as a block** in a schematic, and simulate both at once.

Digital gates drawn on a schematic need none of this: the built-in `digital` parts (gates, a flip-flop,
a multiplexer, and bridges between analog and digital) run in ngspice itself, also in the web app.

## What you need

| To do this | Install |
| --- | --- |
| Write, and rename through all files | Nothing |
| Check and run Verilog | Icarus Verilog (the default), or Verilator for large designs |
| Check and run VHDL | GHDL |
| Run tests written in Python | Python 3 with [cocotb](https://www.cocotb.org/) 2 |
| Format Verilog | [Verible](https://github.com/chipsalliance/verible) |
| Draw a schematic from Verilog | [Yosys](https://github.com/YosysHQ/yosys) |
| Make a layout | [LibreLane](https://librelane.readthedocs.io) and a PDK; see [below](#what-a-layout-needs) |

See [Toolchains](/toolchains/). **Preferences > Tools** shows what FerroSchem found.

## Start a digital workspace

Choose **File > New Workspace...** and pick **Digital**, or **Mixed** for digital and analog
together. The new folder has a counter in `rtl/`, a testbench in `tb/`, and settings for its layout,
so everything below can be tried at once. On the command line:

```sh
ferroschem-cli new my-block --kind digital --pdk sky130A
```

The workspace file says which files belong to the design:

```toml
[digital]
sources = ["rtl/*.v", "tb/*.v"]
```

The browser at the left lists these files and the tree of modules. You can also open files with
**File > Open...** or drop them on the window.

## Write

Each file opens in a tab of its own.

| Key | What it does |
| --- | --- |
| <kbd>Ctrl</kbd>+<kbd>Space</kbd> | Suggest names. Choosing a module writes its instance with all ports |
| <kbd>F12</kbd>, or <kbd>Ctrl</kbd>+click | Go to where a name is declared |
| <kbd>F2</kbd> | Rename it in every source that uses it |
| <kbd>Ctrl</kbd>+<kbd>/</kbd> | Comment lines out, or back in |
| <kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> | Indent the selected lines more or less |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>F</kbd> | Search all files of the workspace |

On a Mac, use <kbd>Cmd</kbd> in place of <kbd>Ctrl</kbd>, except for <kbd>Ctrl</kbd>+<kbd>Space</kbd>.

- FerroSchem checks the sources when you pause, and marks lines with problems. Click a message to go to
  its line. Clear **Check while typing** to check only when you press **Check**.
- **Format** lays the file out with Verible.
- **Beside** shows the file next to another tab.
- **Schematic** draws the module at the cursor as registers, operators and gates, with Yosys. The drawing shows what the code
  means. It is not kept up to date by itself: press the button again after a change. In it,
  right-click a part and choose **Show in Source** to go to its line.

Unsaved files are asked about when you close them, and come back after a crash.

## Test

Open the Digital panel with **View > Digital Sources**.

- **Run** runs the testbench and opens its waveforms in FerroSignal.
- **Tests** lists every testbench of the design. **Run All** runs them one after another, and each
  one shows whether it passed.
- **Run Settings** holds the simulator, the waveform format, how long to run, and **Trust this
  design** (see [Safety](#safety)).

A testbench fails when it reports an error, for example with `$error` or `$fatal` in Verilog or a
failed `assert` in VHDL. A Python file with cocotb tests is a testbench too.

To go from a wave to the code, right-click the signal and choose **Show in Source...**. In the code,
right-click a name and choose **Show in Waveforms**.

## Make a layout

With a PDK and the tools installed, FerroSchem turns a Verilog or SystemVerilog module into a layout
of the PDK's standard cells. LibreLane does the work, with Yosys, OpenROAD, Magic, KLayout and Netgen.

1. Open **Layout** in the Digital panel.
2. Pick the **Module**, the **PDK**, the **Clock** port and its **Period (ns)**. **Utilization (%)** says how full
   the area may be; 45 is a good start.
3. Press **Make Layout**. The panel shows each step. A small block takes about a minute.

The panel then shows whether the block is clean and fast enough for its clock, with its size, number of cells,
timing and power, and the number of errors from routing, DRC and LVS. **Open Layout** shows it.

The results are in `layout/<module>/`: the layout (GDSII, DEF and LEF), the netlists and a report. Keep
them with your design.

Point at the layout to read the net and the cell there. In the code, right-click a name and choose **Show in
Layout** to see its wires. A name that synthesis merged into other logic has none, and the panel says so.

### Settings

They can be kept in the workspace file:

```toml
[digital.layout]
top = "counter"
clock_port = "clk"
clock_period_ns = 20
utilization = 40
# Any setting of LibreLane, by its own name
options = { "PL_TARGET_DENSITY_PCT" = 50 }
```

### What a layout needs

LibreLane starts many other programs. There are two ways to have them:

- **Installed on your computer**, which FerroSchem uses first. LibreLane's own
  [Nix installation](https://librelane.readthedocs.io/en/latest/installation/nix_installation/index.html)
  brings all of them.
- **In LibreLane's container**, when they are not installed. This needs LibreLane itself, and
  Docker or Podman running. The first run downloads the container, about 3 GB.

When something is missing, the panel says what it is.

## Use a module as a block

1. Open the module's file. When the file has several modules, click in the one you want.
2. Press **Make Symbol** above the text. FerroSchem makes a symbol from the module's ports and
   parameters, saves it as `<module>.fsym` in `designs/`, and shows the schematic.
3. Click where the block goes, and wire it like any other part.

**Make Symbol** in the Digital panel does the same for a module picked from the **Block** list, which
has the modules of all your sources. Testbenches are left out: they have no ports.

To see a block's source, descend into it as into a subcircuit, or right-click it and choose
**Show in Source**.

When the module has a finished layout, its symbol gets supply pins too. The block can then be part
of a chip: [LVS](/guides/layout/) with Netgen compares the block's inside as well, against the netlist from
its layout run. KLayout's LVS cannot be used for such a chip, because it leaves out cells without
devices.

The example
[pwm-led-driver](https://github.com/ferromicro/ferroschem-examples/tree/main/pwm-led-driver) shows all of it:
Verilog, tests, layout, symbol, a transistor stage beside the block, the mixed simulation, and
the finished chip.

## Mixed analog and digital runs

Press <kbd>F5</kbd> on a schematic with Verilog or VHDL blocks, and FerroSchem builds each block for
ngspice and runs the whole circuit at once. The digital signals join the analog ones on one time
axis in FerroSignal.

Where an analog net meets a digital pin, FerroSchem puts a converter in between: an analog-to-digital
bridge into a digital input, a digital-to-analog one out of a digital output. It chooses each by the
pin's direction and logic family, and the run lists every converter it added. A bridge you place by
hand always wins. The logic levels follow the PDK's core supply (1.8 V on SKY130, 1.2 V on IHP,
3.3 V on GF180MCU), and can be changed per block.

Blocks inside an analog run need a recent ngspice, such as the one that comes with FerroSchem. `ferroschem-cli doctor` says whether each
simulator can run inside ngspice on your computer.

Verilog blocks run in Icarus Verilog. To use Verilator for them, which takes longer to build a block and is faster in
long runs, set it in the [workspace](/guides/workspaces/): `ferroschem-cli config set digital.simulator verilator`. If
that one is missing, FerroSchem uses the other.

## Safety

A testbench is a program. Before a run, FerroSchem refuses code that reaches outside the run: a
Verilog `$system` call, foreign C functions, and file names outside the project folder. The refusal
names the file and line. A Python test can do anything a program can, so it runs only in a design you
trust. If you wrote the code and trust it, tick **Trust this design** (or pass
`--trusted` on the command line).

## In the web app

You can write Verilog and VHDL in the browser, and the built-in digital gates simulate there. Checking and
running Verilog and VHDL need a simulator on your computer: run the
[Local Bridge](/reference/cli/#sim-bridge) and the web app sends the runs to it. Formatting,
drawing a schematic from Verilog and making a layout need the desktop app or the command line.

## From the command line

```sh
ferroschem-cli hdl sources                       # the Verilog and VHDL files of the project
ferroschem-cli hdl lint                          # compile and list the problems
ferroschem-cli hdl test                          # run every testbench: pass or fail
ferroschem-cli hdl sim tb_counter.v counter.v --dump fst
ferroschem-cli hdl format rtl/counter.v          # needs Verible
ferroschem-cli hdl layout                        # Verilog to a finished layout
ferroschem-cli hdl draw --module counter         # a schematic from Verilog; needs Yosys
ferroschem-cli netlist counter.sch --format verilog -o counter.v
```

See [Command line](/reference/cli/#hdl) for every option.
