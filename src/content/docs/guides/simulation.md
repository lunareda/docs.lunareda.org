---
title: Simulate with ngspice
description: Run operating point, DC sweep, transient, AC and noise analyses on a schematic with ngspice, and probe the results.
---

FerroSchem writes a SPICE netlist of your schematic, runs it through
[ngspice](https://ngspice.sourceforge.io/) and opens the results in FerroWave.

## Before you start

- **Desktop:** FerroSchem runs the ngspice installed on your computer, or the copy of ngspice 47
  that comes in some downloads. See [ngspice](/toolchains/ngspice/). If it finds none, it shows how
  to install it for your system.
- **Web app:** a copy of ngspice runs inside the browser. It loads the first time you simulate,
  and works offline after that. To use your computer's own ngspice, OpenVAF and PDKs from the
  browser, run the [Local Bridge](/reference/cli/#sim-bridge) and pick **Local Bridge (sim-bridge)**
  in **Preferences > Simulation**.

## Run a simulation

1. Press <kbd>S</kbd>, or choose **Simulate > SPICE Directive / Analysis...**, to open the
   **Simulation Command** dialog. Pick an analysis and fill in its values, then **Save to
   Schematic** or **Save & Run**. The analysis is stored on the schematic as a SPICE directive.
2. Press <kbd>F5</kbd> to run it.
3. The results open in the **Waveforms** tab. <kbd>Shift</kbd>+<kbd>W</kbd> shows or hides it.

| Analysis | What it answers |
| --- | --- |
| Operating point | The DC voltage on every net and the current in every device |
| DC sweep | How the circuit responds as one source steps from a start value to a stop value |
| Transient | How voltages and currents change over time |
| AC | Gain and phase against frequency, by decade, octave or linear steps |
| Noise | The noise at an output, against frequency |

**Simulate > Setup & Log** shows the analysis in use, lets you override it for one run, and shows
ngspice's log, the netlist that was run and the run's status.

FerroSchem asks ngspice to save device currents as well as node voltages, so you can plot the
current in a resistor or a transistor terminal, not only in sources.

## See the operating point on the schematic

After an operating-point run, **Simulate > Operating Point Badges** writes each net's voltage on
the schematic.

## Probe the schematic

Press <kbd>P</kbd> for the probe tool, then:

- **Click a wire** to plot that net's voltage.
- **Click a device pin** to plot the current through it.
- **Drag from one net to another** to plot the voltage between them.
- **<kbd>Alt</kbd>+click a part** to plot the power it dissipates.

**Preferences > Simulation > Switch to Probe [P] when a simulation finishes** picks the probe tool
for you after each run.

## Corners

To compare corners, give each one a name, a temperature and the model section to use. In the app
they are under **Corners** in **Simulate > Setup & Log**, with **Run Corners**. FerroWave draws the
results of all corners over each other.

```sh
ferroschem-cli sim amp.sch --tran 1n 2u --corner tt:27:tt --corner ss:125:ss --corner ff:-40:ff --plot amp.svg
```

## Parts and models

- **Built-in parts:** 55 basic parts, from resistors and sources to transistors, behavioural
  blocks and digital gates.
- **Starter models:** 30 general-purpose diodes, LEDs, transistors, op-amps, regulators, a
  comparator and a 555 timer, with models made for FerroSchem.
- **Model files from a maker or a website:** see
  [External component models](/guides/models/).
- **PDK transistors:** see [Set up a PDK](/guides/pdks/).

## Behavioural and compiled models

- **Behavioural sources:** place a ready-made behavioural part and set its equation.
- **Verilog-A:** FerroSchem compiles a Verilog-A file with OpenVAF, makes a symbol for it, and
  loads the compiled model whenever a design uses that symbol. There is no menu entry for this yet:
  see [Use a Verilog-A model](/toolchains/verilog-a/#use-a-verilog-a-model).
- **Code models:** on the desktop, ngspice code models written in C can be compiled and used as
  parts. This needs a [C compiler](/toolchains/verilog-a/#a-c-compiler-for-code-models).
- **Verilog and VHDL blocks:** see [Verilog and VHDL](/guides/digital/).

## From the command line

The `sim` command runs any analysis without opening the app and can save a plot, the raw
results or the netlist it ran:

```sh
ferroschem-cli sim inverter.sch --dc vin 0 1.8 0.01 --signal "v(out)" --plot transfer.png
ferroschem-cli sim amp.sch --ac dec 20 1 1G --raw-out amp.raw
ferroschem-cli sim --raw amp.raw --signal "v(out)" --plot bode.svg
```

See [Command line](/reference/cli/#sim) for every option.
