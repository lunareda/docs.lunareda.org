---
title: Check a layout
description: Run DRC, LVS and parasitic extraction on a GDS or Magic layout from FerroSchem.
---

FerroSchem runs open-source layout tools for you and reads their reports. It answers three questions
about a finished layout:

- **DRC:** does the layout keep to the factory's drawing rules?
- **LVS:** is the layout the same circuit as the schematic?
- **Extraction:** how does the circuit behave with the layout's own wires added?

These checks run from the command line. FerroSchem reads GDSII (`.gds`) and Magic (`.mag`) layouts; it
does not edit them. FerroLayout, our own layout editor, is planned.

## Before you start

Install the tools you need and a PDK:

| Check | Tools |
| --- | --- |
| DRC | [KLayout](https://www.klayout.de/) or [Magic](http://opencircuitdesign.com/magic/) |
| LVS | Magic and [Netgen](http://opencircuitdesign.com/netgen/) |
| Extraction | Magic, and ngspice to simulate the result |

They have to be on your `PATH`. To use another copy, set `KLAYOUT_BIN`, `MAGIC_BIN` or `NETGEN_BIN` to its
full path.

Set `PDK_ROOT` as in [Set up a PDK](/guides/pdks/), and name the PDK with `--pdk` or the `PDK` variable.

## Look at a layout

```sh
ferroschem-cli layout inspect inv.gds --pdk sky130A
ferroschem-cli layout render inv.gds --pdk sky130A -o inv.png
```

`inspect` lists the cell's size and layers, and `--cells` lists every cell in the file. `render` draws a
cell to PNG or SVG. For a file with many cells, pick one with `--cell <name>`.

## DRC

```sh
ferroschem-cli drc inv.gds --pdk sky130A
ferroschem-cli drc inv.mag --pdk sky130A --tool magic --render drc.png
```

KLayout is the default for GDSII files. The two tools do not check exactly the same rules, so run both
before you send a chip out. `--render` draws the layout with the violations marked.

## LVS

```sh
ferroschem-cli lvs comparator.mag comparator.sch --pdk sky130A
```

Magic works out the circuit from the layout, FerroSchem writes the netlist of the schematic, and Netgen
compares the two. You can give a SPICE file in place of the schematic. A mismatch is one of these:

| Kind | Usual cause |
| --- | --- |
| `property` | A size was changed on one side only |
| `pin` | A label is missing or misspelt |
| `device` | A part was forgotten |
| `net` | A wrong connection. One mistake can show up as several nets, so start with the one that has the fewest connections |

For parts that exist only for simulation, such as an estimated wire capacitor, set the property
`lvs_ignore=open` to leave the part out or `lvs_ignore=short` to join its pins.

## Extraction

```sh
ferroschem-cli pex ringosc.mag --pdk sky130A -o ringosc_pex.spice
ferroschem-cli pex ringosc.mag --pdk sky130A --testbench tb.sch --tran 10p,120n \
  --signals "v(out)" --plot before_after.svg
```

The first command writes a netlist with the wires' capacitance. The second simulates your testbench with
and without it and plots both. Add `--resistance` to include the wires' resistance too; the simulation
takes longer.

## Clean, not clean, or not finished

A tool that stops early can look like a clean result. FerroSchem reports that as its own case:

| Exit code | DRC | LVS |
| --- | --- | --- |
| 0 | No violations | The circuits match |
| 2 | Violations found | A mismatch |
| 1 | The check did not finish | The check did not finish |

## Known limits

- LVS uses Magic and Netgen. The KLayout LVS decks of the PDKs are not connected yet.
- With recent versions of the IHP PDK, LVS can report property errors on a layout that is correct.
- Magic does not extract every GF180MCU device, such as its n-well resistor, so a design that uses one
  cannot match.
- The GF180MCU rule deck for KLayout needs KLayout 0.30 or newer.
- OASIS files and compressed GDS files are not supported yet.
