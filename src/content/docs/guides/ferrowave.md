---
title: Read waveforms in FerroWave
description: Plot simulation results, measure with cursors, and compare corners in FerroWave.
---

FerroWave is FerroSchem's waveform viewer. In the first release it is built into FerroSchem and
opens in the **Waveforms** tab after a simulation. Press <kbd>Shift</kbd>+<kbd>W</kbd> to show or
hide it.

## What it plots

- **Operating point:** a table of node voltages and device currents.
- **DC sweeps and transient runs:** signals against the swept value or time.
- **AC runs:** gain and phase against a logarithmic frequency axis.
- **Digital signals:** drawn as logic traces alongside analog ones.

FerroWave also opens ngspice `.raw` files that came from somewhere else. It reads large files as a
stream and keeps only the signals and samples it needs to draw, so big runs open without running out
of memory.

## Move around the plot

With the pointer over the plot:

| Key | What it does |
| --- | --- |
| <kbd>F</kbd> | Fit every trace in view |
| <kbd>Backspace</kbd> | Undo the last zoom |
| <kbd>C</kbd> | Show or hide the two measurement cursors |
| <kbd>A</kbd> / <kbd>B</kbd> | Pick cursor A or cursor B |
| <kbd>←</kbd> / <kbd>→</kbd> | Move the picked cursor one sample; hold <kbd>Shift</kbd> for ten |
| <kbd>Esc</kbd> | Stop placing a note |

The cursors show each trace's value where they sit and the difference between them.

## Plot an expression

Type an expression in place of a signal name to plot a derived value, for example:

- `v(out) - v(in)` for the voltage between two nets.
- `v(out) * i(r1)` for power.

## Compare corners

When a simulation runs several corners, FerroWave draws them over each other so you can see the
spread at a glance. See [Corners](/guides/simulation/#corners).

## From Python

The FerroSchem Python package can drive FerroSchem from a script and turn simulation results into
NumPy arrays for your own analysis.
