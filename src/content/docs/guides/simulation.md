---
title: Simulate with ngspice
description: Run operating point, DC sweep, transient, AC and noise analyses on a schematic with ngspice, and probe the results.
---

FerroSchem writes a SPICE netlist of your schematic, runs it through
[ngspice](https://ngspice.sourceforge.io/) and opens the results in FerroSignal.

## Before you start

- **Desktop:** FerroSchem runs the ngspice installed on your computer, or the copy of ngspice 47
  that comes in some downloads. See [ngspice](/toolchains/). If it finds none, it shows how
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

### Circuits that switch, such as converters

ngspice's usual way to step a transient run, Trapezoidal, can ring from one time step to the next in a circuit
that switches hard, or stop with *Timestep too small*. For such a circuit, choose **Gear** under **Integration
method** in **Simulate > Setup & Log**. Keep Trapezoidal for oscillators and filters, because Gear also damps
ringing that is real.

If a start-up still stops, enter `1` for **trtol** and click **Apply**. ngspice then takes smaller steps, so the
run is slower. Its default is 7.

The desktop app saves both in the open [workspace](/guides/workspaces/), so everyone who opens it gets the same
results. They are in `ferroschem.toml`, for the command line too:

```toml
[sim]
method = "gear"
trtol = 1
```

A `method` or `trtol` in the schematic's own `.options` line goes first.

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
they are under **Corners** in **Simulate > Setup & Log**, with **Run Corners**. FerroSignal draws the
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
  loads the compiled model whenever a design uses that symbol. See
  [Use a Verilog-A model](#use-a-verilog-a-model).
- **Code models:** on the desktop, ngspice code models written in C can be compiled and used as
  parts. This needs a C compiler; see [Toolchains](/toolchains/).
- **Verilog and VHDL blocks:** see [Verilog and VHDL](/guides/digital/).

## Use a Verilog-A model

This needs OpenVAF; see [Toolchains](/toolchains/). There is no menu entry for it yet, so compile the
file from the command line:

```sh
ferroschem-cli exec --new --cmd sim.veriloga.compile '{"path":"diode.va"}' --json
```

In PowerShell, write a `\` before each quote inside the braces:

```powershell
ferroschem-cli exec --new --cmd sim.veriloga.compile '{\"path\":\"diode.va\"}' --json
```

The answer holds the symbol as text in `generated_fsym`. Save that text as a `.fsym` file in your
project, such as `diode.fsym`, and place it like any other symbol; the model's parameters are its
properties. Files that the model includes are found beside it.

The symbol names the compiled library, which stays on the computer that compiled it. After you
change the `.va` file, or on another computer, compile it again and use the new symbol.

## From the command line

The `sim` command runs any analysis without opening the app and can save a plot, the raw
results or the netlist it ran:

```sh
ferroschem-cli sim inverter.sch --dc vin 0 1.8 0.01 --signal "v(out)" --plot transfer.png
ferroschem-cli sim amp.sch --ac dec 20 1 1G --raw-out amp.raw
ferroschem-cli sim --raw amp.raw --signal "v(out)" --plot bode.svg
```

See [Command line](/reference/cli/#sim) for every option.
