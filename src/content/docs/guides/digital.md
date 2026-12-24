---
title: Verilog and VHDL
description: Run Verilog and VHDL testbenches, place modules as schematic blocks, and simulate digital blocks inside an analog circuit.
---

FerroSchem works with digital designs in three ways:

- **Digital gates on the schematic.** The built-in `digital` parts (gates, a flip-flop, a
  multiplexer, and bridges between analog and digital) run in ngspice itself, on the desktop and in
  the web app.
- **Verilog and VHDL testbenches**, run on their own by a digital simulator, with the waveform shown
  in FerroWave.
- **Verilog and VHDL blocks inside a schematic**, simulated together with the analog circuit around
  them in one run.

The last two need a simulator on your computer: Icarus Verilog (the default), Verilator for large
designs and long runs, or GHDL for VHDL. See [Toolchains](/toolchains/).

## The Digital Sources panel

Open it with **View > Digital Sources**. It holds your Verilog (`.v`, `.sv`, `.vh`) and VHDL (`.vhd`,
`.vhdl`) files in plain-text tabs with highlighting, line numbers and find.

- **Open...** adds files, and so does dropping them on the window. **Project Sources** adds the
  ones in the open project or workspace, and **New** starts a Verilog testbench.
- **Save**, **Reload from Disk** and **Close File** act on the file shown. A file changed on disk is
  read again.
- Below the file: the **Simulator**, the **Waveform** format (VCD or FST), how long to **Run for**,
  and **Trust this design** (see [Safety](#safety)).
- **Check** compiles the sources and lists the problems; click one to go to its line.
- **Run** runs the testbench and opens its waveform in FerroWave.

## Make a block from a module

1. Open the module's file in the Digital Sources panel.
2. Under **Block**, pick the module and press **Make Symbol**. FerroSchem makes a symbol from the
   module's ports and parameters, and places it.
3. Wire it into your schematic like any other part.

To see a block's source, descend into it as into a subcircuit. From the command line,
`ferroschem-cli hdl symbol --module <name>` does the same.

## Mixed analog and digital runs

Press <kbd>F5</kbd> on a schematic with Verilog or VHDL blocks, and FerroSchem builds each block for
ngspice and runs the whole circuit at once. The digital signals join the analog ones on one time
axis in FerroWave.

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
names the file and line. If you wrote the code and trust it, tick **Trust this design** (or pass
`--trusted` on the command line).

## In the web app

The built-in digital gates simulate in the browser. Verilog and VHDL need a simulator on your
computer: run the [Local Bridge](/reference/cli/#sim-bridge) and the web app sends the runs to it.

## From the command line

```sh
ferroschem-cli hdl sources                       # the Verilog and VHDL files of the project
ferroschem-cli hdl lint counter.v                # compile and list the problems
ferroschem-cli hdl sim tb_counter.v counter.v --dump fst
ferroschem-cli hdl sim tb.vhd counter.vhd --simulator ghdl
ferroschem-cli netlist counter.sch --format verilog -o counter.v
```

See [Command line](/reference/cli/#hdl) for every option.
