---
title: Read waveforms in FerroSignal
description: Plot simulation results, open .raw, VCD and FST files, measure with cursors, and compare corners in FerroSignal.
---

FerroSignal is FerroSchem's waveform viewer. It is built into FerroSchem and opens in the
**Waveforms** tab after a simulation. Press <kbd>Shift</kbd>+<kbd>W</kbd> to show or hide it.

## What it plots

- **Operating point:** a table of node voltages and device currents.
- **DC sweeps and transient runs:** signals against the swept value or time.
- **AC runs:** gain and phase against a logarithmic frequency axis.
- **Digital signals:** drawn as logic traces and buses alongside analog ones.

## Open a results file

FerroSignal also opens results that came from somewhere else:

- ngspice `.raw` files, binary or text.
- **VCD** and **FST** files, the value dumps that Verilog and VHDL simulators write.

Open them from **Home > Start > FerroSignal**, with **Simulate > Open Waveform Files...**, or by
dropping them on the window. You can pick several files at once. Each opens in a tab of its own,
named after the file, in the same row as the schematics.

To compare two results in one plot, open one and add the other with the overlay button in its
toolbar. To probe the nets of a schematic in results you already have, show the schematic and choose
**Simulate > Import waveforms**: the file then takes the place of that schematic's own results.

FerroSignal reads large files as a stream and keeps only the signals and samples it needs
to draw, so big runs open without running out of memory.

## Move around the plot

With the pointer over the plot:

| Key | What it does |
| --- | --- |
| <kbd>F</kbd> | Fit every trace in view |
| <kbd>+</kbd> / <kbd>-</kbd> | Zoom in and out along the X axis |
| <kbd>Shift</kbd>+<kbd>+</kbd> / <kbd>Shift</kbd>+<kbd>-</kbd> | Zoom in and out along the Y axis |
| <kbd>[</kbd> / <kbd>]</kbd> or <kbd>Page Up</kbd> / <kbd>Page Down</kbd> | Pan left and right |
| <kbd>Backspace</kbd> | Undo the last zoom |
| <kbd>Ctrl</kbd>+<kbd>Z</kbd> / <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> | Undo and redo view changes |
| <kbd>G</kbd> | Show or hide the grid |
| <kbd>L</kbd> | Switch the X axis between linear and logarithmic |
| <kbd>1</kbd> to <kbd>9</kbd> | Pick a pane |
| <kbd>/</kbd> | Search the signal list |
| <kbd>?</kbd> or <kbd>F1</kbd> | Show the keys |

## Measure with cursors

| Key | What it does |
| --- | --- |
| <kbd>C</kbd> | Show or hide the two cursors, A and B |
| <kbd>A</kbd> / <kbd>B</kbd> | Pick cursor A or cursor B |
| <kbd>←</kbd> / <kbd>→</kbd> | Move the picked cursor one sample; hold <kbd>Shift</kbd> for ten |
| <kbd>H</kbd> | Show or hide horizontal cursors, to read levels |
| <kbd>Z</kbd> | Zoom to the span between the cursors |
| <kbd>Esc</kbd> | Stop placing a note |

The cursors show each trace's value where they sit and the difference between them. When several
corners are drawn, the **Cursors** list has a line for each corner.

## Plot an expression

Type an expression in place of a signal name to plot a derived value, for example:

- `v(out) - v(in)` for the voltage between two nets.
- `v(out) * i(r1)` for power.

## Compare corners

When a simulation runs several corners, FerroSignal draws them over each other so you can see the
spread at a glance. See [Corners](/guides/simulation/#corners).

## On a phone

Pinch to zoom in time, and drag with one finger to pan or to move a cursor. See
[Use it on a phone or tablet](/guides/phone/#read-waveforms).

## From Python

FerroSchem's [Python package](/guides/python/#the-python-package) can drive FerroSchem from a
script and turn simulation results into NumPy arrays for your own analysis.
