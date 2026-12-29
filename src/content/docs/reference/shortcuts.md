---
title: Keyboard shortcuts
description: Every key the LunarSchem canvas, the LunarWave plot and the layout editor respond to.
---

On macOS, use <kbd>Cmd</kbd> wherever this page says <kbd>Ctrl</kbd>. Press <kbd>?</kbd> on the
canvas to see the keys in the app.

## Files, tabs and panels

| Key | What it does |
| --- | --- |
| <kbd>Ctrl</kbd>+<kbd>N</kbd> | New tab |
| <kbd>Ctrl</kbd>+<kbd>O</kbd> | Open a file |
| <kbd>Ctrl</kbd>+<kbd>S</kbd> | Save |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> | Save as |
| <kbd>Ctrl</kbd>+<kbd>W</kbd> | Close the tab |
| <kbd>Ctrl</kbd>+<kbd>,</kbd> | Preferences |
| <kbd>Ctrl</kbd>+<kbd>K</kbd> or <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> | Command palette |
| <kbd>Ctrl</kbd>+<kbd>P</kbd> | Open a workspace file by name |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>F</kbd> | Search inside the workspace's files |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>H</kbd> | Show or hide the History panel |
| <kbd>Ctrl</kbd>+<kbd>`</kbd> | Show or hide the script console (<kbd>Ctrl</kbd> on macOS too) |
| <kbd>?</kbd> | Show the keys |

## Tools

| Key | What it does |
| --- | --- |
| <kbd>A</kbd> | Open the component picker |
| <kbd>I</kbd> | Place tool |
| <kbd>W</kbd> | Wire tool |
| <kbd>Space</kbd> | While wiring, switch which way the corner goes; while placing or moving, rotate |
| <kbd>B</kbd> | Box select |
| <kbd>Shift</kbd>+<kbd>L</kbd> | Draw a line (<kbd>L</kbd> in a symbol) |
| <kbd>T</kbd> | Add text |
| <kbd>P</kbd> | Probe tool on a schematic; pin tool on a symbol |
| <kbd>S</kbd> or <kbd>.</kbd> | Simulation command and SPICE directives |
| <kbd>Esc</kbd> | End what is in hand, then the tool, then the selection |

## Place a part with one key

On a schematic, these keys pick a part and start placing it:

| Key | Part |
| --- | --- |
| <kbd>R</kbd> | Resistor |
| <kbd>C</kbd> | Capacitor |
| <kbd>L</kbd> | Inductor |
| <kbd>D</kbd> | Diode |
| <kbd>V</kbd> | Voltage source |
| <kbd>Shift</kbd>+<kbd>I</kbd> | Current source |
| <kbd>G</kbd> | Ground |
| <kbd>Shift</kbd>+<kbd>V</kbd> | Supply |
| <kbd>N</kbd> | Net label |
| <kbd>Shift</kbd>+<kbd>N</kbd> | NMOS transistor |
| <kbd>Shift</kbd>+<kbd>P</kbd> | PMOS transistor |

## Editing

| Key | What it does |
| --- | --- |
| <kbd>M</kbd> | Move the selection |
| <kbd>Shift</kbd>+<kbd>M</kbd> | Drag the selection with connected wires (rubberband) |
| <kbd>Tab</kbd> (while moving) | Cycle wire rubberband mode for the current drag (Off / Ortho / Straight) |
| <kbd>U</kbd> | Cycle default wire rubberband mode (Off / Ortho / Straight) |
| <kbd>Shift</kbd>+<kbd>R</kbd> or <kbd>Ctrl</kbd>+<kbd>R</kbd> | Rotate |
| <kbd>X</kbd> or <kbd>Shift</kbd>+<kbd>F</kbd> | Flip left to right |
| <kbd>Y</kbd> | Flip top to bottom |
| Arrow keys | Move the selection one grid step; with nothing selected, pan |
| <kbd>Tab</kbd> | While moving, change how the attached wires follow |
| <kbd>Enter</kbd> | Edit the selected part or wire in the Inspector |
| <kbd>Delete</kbd> or <kbd>Backspace</kbd> | Delete the selection |
| <kbd>Ctrl</kbd>+<kbd>C</kbd> / <kbd>X</kbd> / <kbd>V</kbd> | Copy, cut, paste |
| <kbd>Ctrl</kbd>+<kbd>D</kbd> | Duplicate |
| <kbd>Ctrl</kbd>+<kbd>A</kbd> | Select all |
| <kbd>Ctrl</kbd>+<kbd>Z</kbd> | Undo |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> or <kbd>Ctrl</kbd>+<kbd>Y</kbd> | Redo |
| <kbd>Ctrl</kbd>+<kbd>F</kbd> | Find |
| <kbd>Ctrl</kbd>+<kbd>H</kbd> | Find and replace |

## View

| Key | What it does |
| --- | --- |
| <kbd>F</kbd> or <kbd>Ctrl</kbd>+<kbd>0</kbd> | Fit the schematic in view |
| <kbd>Shift</kbd>+<kbd>Z</kbd> | Fit the selection in view |
| <kbd>+</kbd> / <kbd>-</kbd> | Zoom in and out |
| <kbd>Shift</kbd>+<kbd>G</kbd> | Show or hide the grid |
| <kbd>[</kbd> / <kbd>]</kbd> | Finer or coarser grid |
| <kbd>K</kbd> | Highlight the net under the pointer |
| <kbd>Shift</kbd>+<kbd>K</kbd> | Clear highlighted nets |

## Simulation and waveforms

| Key | What it does |
| --- | --- |
| <kbd>F5</kbd> or <kbd>Ctrl</kbd>+<kbd>Enter</kbd> | Run what is in front: simulate a schematic, run a Verilog or VHDL testbench, or check a layout |
| <kbd>Shift</kbd>+<kbd>W</kbd> | Show or hide the Waveforms tab |

With the pointer over a LunarWave plot:

| Key | What it does |
| --- | --- |
| <kbd>F</kbd> | Fit every trace in view |
| <kbd>+</kbd> / <kbd>-</kbd> | Zoom along the X axis |
| <kbd>Alt</kbd>+<kbd>+</kbd> / <kbd>Alt</kbd>+<kbd>-</kbd> | Zoom along the Y axis |
| Right-drag, <kbd>Space</kbd>+drag, <kbd>Alt</kbd>+drag, or middle-drag | Pan X and Y freely |
| Drag on plot | 2D box zoom (<kbd>Esc</kbd> cancels) |
| <kbd>[</kbd> / <kbd>]</kbd> or <kbd>Page Up</kbd> / <kbd>Page Down</kbd> | Pan left and right |
| <kbd>Backspace</kbd> | Undo the last zoom |
| <kbd>Ctrl</kbd>+<kbd>Z</kbd> / <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> | Undo and redo view changes |
| <kbd>C</kbd> | Show or hide the cursors |
| <kbd>A</kbd> / <kbd>B</kbd> | Pick cursor A or B |
| <kbd>←</kbd> / <kbd>→</kbd> | Move the picked cursor one sample; hold <kbd>Shift</kbd> for ten |
| <kbd>H</kbd> | Show or hide horizontal cursors |
| <kbd>Z</kbd> | Zoom to the span between the cursors |
| <kbd>G</kbd> | Show or hide the grid |
| <kbd>L</kbd> | Linear or logarithmic X axis |
| <kbd>1</kbd> to <kbd>9</kbd> | Pick a pane |
| <kbd>/</kbd> | Search the signal list |
| <kbd>?</kbd> or <kbd>F1</kbd> | Show the keys |

## Layout editor

The keys of the drawing tools are in [Draw and check a layout](/guides/layout/#draw-or-change-a-layout).

With the pointer over the **Layout** panel:

| Key | What it does |
| --- | --- |
| <kbd>F</kbd> | Fit the cell in view |
| <kbd>+</kbd> / <kbd>-</kbd> | Zoom in and out |
| Arrow keys | Pan |
| <kbd>G</kbd> | Show or hide the grid |
| <kbd>M</kbd> | Show or hide the DRC markers |
| <kbd>R</kbd> | Ruler tool |
| <kbd>N</kbd> | Net tool |
| <kbd>X</kbd> | Section tool |
| <kbd>K</kbd> | Clear the rulers |
| <kbd>0</kbd> / <kbd>1</kbd> / <kbd>2</kbd> | Show the hierarchy that many levels deep |
| <kbd>F2</kbd> | Show the whole hierarchy |

## In the web app

The keys are the same, except for those that the browser keeps for itself:

| Instead of | Use | Why |
| --- | --- | --- |
| <kbd>F5</kbd> | <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>Cmd</kbd>+<kbd>Enter</kbd> on a Mac) | F5 loads the page again |
| <kbd>Ctrl</kbd>+<kbd>N</kbd> | **File > New Schematic**, or the **+** beside the tabs | It opens a browser window |
| <kbd>Ctrl</kbd>+<kbd>W</kbd> | **File > Close Tab**, or the **x** on the tab | It closes the browser tab, which asks first when something isn't saved |

On a Mac, <kbd>Ctrl</kbd>+<kbd>N</kbd>, <kbd>Ctrl</kbd>+<kbd>W</kbd> and <kbd>Ctrl</kbd>+<kbd>H</kbd> work in place of
<kbd>Cmd</kbd>+<kbd>N</kbd>, <kbd>Cmd</kbd>+<kbd>W</kbd> and <kbd>Cmd</kbd>+<kbd>H</kbd>.
<kbd>Ctrl</kbd> with <kbd>+</kbd> or <kbd>-</kbd> zooms the page; <kbd>+</kbd> and <kbd>-</kbd> alone zoom the schematic.
