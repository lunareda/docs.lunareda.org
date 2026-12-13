---
title: Simulate with ngspice
description: Run operating point, DC sweep, transient and AC analyses on a schematic with ngspice.
---

FerroSchem writes a SPICE netlist of your schematic, runs it through
[ngspice](https://ngspice.sourceforge.io/) and opens the results in FerroWave.

## Before you start

- On the desktop, install ngspice first. See [Install](/start/install/#install-ngspice-for-simulation).
- In the web app, a copy of ngspice runs inside the browser. It loads the first time you simulate,
  and works offline after that.

## Run a simulation

1. Open the **Simulation Setup** panel and pick an analysis.
2. Press <kbd>F5</kbd> to run it.
3. The results open in the **Waveforms** tab. <kbd>Shift</kbd>+<kbd>W</kbd> shows or hides it.

| Analysis | What it answers |
| --- | --- |
| Operating point | The DC voltage on every net and the current in every device |
| DC sweep | How the circuit responds as one source steps from a start value to a stop value |
| Transient | How voltages and currents change over time |
| AC | Gain and phase against frequency, by decade, octave or linear steps |

FerroSchem asks ngspice to save device currents as well as node voltages, so you can plot the
current in a resistor or a transistor terminal, not only in sources.

## Probe the schematic

Press <kbd>P</kbd> for the probe tool, then:

- **Click a wire** to plot that net's voltage.
- **Click a device pin** to plot the current through it.
- **Drag from one net to another** to plot the voltage between them.
- **Hold Alt over a part** to see the power it dissipates.

## Corners

To compare corners, give each one a name, a temperature and the model section to use. FerroWave
draws the results of all corners over each other.

```sh
ferroschem-cli sim amp.sch --tran 1n 2u --corner tt:27:tt --corner ss:125:ss --corner ff:-40:ff --plot amp.svg
```

## Behavioural and compiled models

- **Behavioural sources:** place a ready-made behavioural part and set its equation.
- **Verilog-A:** FerroSchem compiles Verilog-A files with OpenVAF and loads the result into
  ngspice. Install OpenVAF on the desktop to use them.
- **Code models:** on the desktop, ngspice code models written in C can be compiled and used as
  parts. This needs a C compiler.

## From the command line

The `sim` command runs any analysis without opening the app and can save a plot, the raw
results or the netlist it ran:

```sh
ferroschem-cli sim inverter.sch --dc vin 0 1.8 0.01 --signal "v(out)" --plot transfer.png
ferroschem-cli sim amp.sch --ac dec 20 1 1G --raw-out amp.raw
ferroschem-cli sim --raw amp.raw --signal "v(out)" --plot bode.svg
```

See [Command line](/reference/cli/#sim) for every option.
