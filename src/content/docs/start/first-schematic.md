---
title: Your first schematic
description: Draw a CMOS inverter, check it and save it.
---

This walk-through draws a CMOS inverter: one PMOS and one NMOS transistor between the supply and
ground, with their gates tied together as the input and their drains tied together as the output.

On macOS, use <kbd>Cmd</kbd> wherever this page says <kbd>Ctrl</kbd>.

## 1. Start a schematic

Press <kbd>Ctrl</kbd>+<kbd>N</kbd> for a new tab. The canvas opens with a grid; press <kbd>G</kbd>
to hide or show it, and <kbd>[</kbd> or <kbd>]</kbd> to make it finer or coarser.

## 2. Place the parts

1. Press <kbd>A</kbd> to open the component picker and search for `pmos`.
2. Click on the canvas to place it. Press <kbd>R</kbd> to rotate it, or <kbd>X</kbd> and
   <kbd>Y</kbd> to flip it, before or after you place it.
3. Place an `nmos` below it, then `vdd`, `gnd`, an `ipin` for the input and an `opin` for the output.

The Browser panel lists the symbol libraries FerroSchem found. To use xschem's own libraries or a
PDK, see [Work with xschem files](/guides/xschem/).

## 3. Wire them

Press <kbd>W</kbd> for the wire tool and click from pin to pin. While you draw, press
<kbd>Space</kbd> to switch which way the wire's corner goes. Press <kbd>Esc</kbd> to finish.

Wires that meet at a pin or end on another wire connect. Pins and labels with the same name connect
too, even when no wire joins them.

## 4. Set values

Select a part and change its properties, such as its width, length or model name, in the
Inspector panel.

## 5. Check it

Choose **Inspect → Run ERC** to run the electrical rules check. The ERC panel reports nets that are shorted together,
inputs that nothing drives, and nets with more than one driver.

To follow a net, hover over a wire and press <kbd>K</kbd> to highlight it. <kbd>Shift</kbd>+<kbd>K</kbd>
clears the highlights.

## 6. Save it

Press <kbd>Ctrl</kbd>+<kbd>S</kbd>. Choose `.fsch` to save in FerroSchem's own format, or `.sch`
to save an xschem file. Each subcircuit sheet is saved to a file of its own.

## Next

- [Simulate it with ngspice](/guides/simulation/)
- [All keyboard shortcuts](/reference/shortcuts/)
