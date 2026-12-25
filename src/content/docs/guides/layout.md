---
title: Draw and check a layout
description: Draw or change a GDSII layout, and run DRC, LVS and parasitic extraction from the FerroSchem app or the command line.
---

FerroSchem runs open-source layout tools for you and reads their reports. It answers three questions
about a finished layout:

- **DRC:** does the layout keep to the factory's drawing rules?
- **LVS:** is the layout the same circuit as the schematic?
- **Extraction:** how does the circuit behave with the layout's own wires added?

You can also draw and change the layout itself, with the editor of FerroLayout, which is built in. It
reads and writes GDSII (`.gds`, and gzip-compressed `.gds.gz`). Magic (`.mag`), DEF (`.def`) and LEF
(`.lef`) files can be viewed.

The checks run in the desktop app and from the command line. The web app opens GDSII layouts and
sends checks to the [Local Bridge](#in-the-web-app); it does not open `.mag`, `.def` or `.lef` files.

To make a layout from Verilog, see [Verilog and VHDL](/guides/digital/#make-a-layout).

## Before you start

Install the tools you need and a full PDK:

| Check | Tools |
| --- | --- |
| DRC | Magic or KLayout |
| LVS | Magic and Netgen, or KLayout |
| Extraction | Magic, and ngspice to simulate the result |

The page for your system under [Toolchains](/toolchains/) shows how to install them, and [PDKs with ciel](/guides/pdks/#download-a-pdk)
how to get a PDK with its rule files. The SkyWater core pack that FerroSchem downloads holds no
rule files, so it is not enough here.

Set `PDK_ROOT` and `PDK` as in [Set up a PDK](/guides/pdks/#use-a-full-pdk), or name them in the
check's settings. A check runs with the PDK that the layout is drawn for: when several PDKs are
installed, FerroSchem finds it from the layout's own layers. If you name a PDK that does not fit the
layout, the check stops and says so, because the wrong rules can call a bad layout clean.

## In the app

### Open a layout

- **File > Open Layout...** or **Home > Start > FerroLayout** opens `.gds` or `.mag` files. You can pick several at once.
- Drop the files on the window. Schematics can be among them.

Each layout opens in a tab of its own, named after the file, in the same row as the schematics.
Opening a file again goes to its tab and reads the file again, so do this after a change in Magic or
KLayout. In the web app, which sees file names without their folders, a second file of the same name
takes the place of the first.

A layout belongs to the schematic with the same name: `inv.gds` goes with `inv.fsch`. When you go to
the layout's tab, its schematic is the one behind it, and <kbd>Esc</kbd> goes back there. A layout
with another name goes with the schematic that was shown when you opened it, unless that one has a
layout already.

To see layout and schematic side by side, pick another place for the layout in the switcher at the
top of its tab.

The tab draws the layout with the PDK's layers. Along its top:

- **Display mode:** **Clean** (conductors and vias, in stack order), **Routing** (metals and vias
  only), **Devices** (wells, implants, diffusion, poly and contacts) or **PDK** (the PDK's own
  layer colours and fills).
- **Tools:** **Ruler** to measure, **Net** to highlight the whole net of a wire you click, and
  **Section** to see the cut through the layer stack between two points you click.
- **Gates** marks each transistor as N or P, with its width and length when you hover over it.
- The **layer list** turns layers on and off, and the **cell tree** picks the cell to show.

With the pointer over the layout:

| Key | What it does |
| --- | --- |
| <kbd>F</kbd> | Fit the cell in view |
| <kbd>+</kbd> / <kbd>-</kbd> | Zoom in and out |
| Arrow keys | Pan |
| <kbd>G</kbd> | Show or hide the grid |
| <kbd>M</kbd> | Show or hide the DRC markers |
| <kbd>R</kbd> / <kbd>N</kbd> / <kbd>X</kbd> | Ruler, Net or Section tool |
| <kbd>K</kbd> | Clear the rulers |
| <kbd>0</kbd> / <kbd>1</kbd> / <kbd>2</kbd> | Show the hierarchy that many levels deep |
| <kbd>F2</kbd> | Show the whole hierarchy |

### Draw or change a layout

Choose **File > New Layout** for an empty layout, which takes the PDK of your project. A layout you
open is only shown at first, so that nothing moves by accident: press **Edit** to change it. Magic
layouts cannot be changed.

1. Turn on **Schematic**. **Place missing devices** draws the transistors, resistors and capacitors of
   the open schematic at their sizes, and names what it left out.
2. Wire them. Thin lines join the pins that still need a wire, and each goes away when its wire is
   there.
3. Watch **Live DRC**. It marks breaches of the main width, spacing, area and enclosure rules while
   you draw. It finds less than the PDK's own rules, so run the full DRC and LVS too.
4. Save. Layouts are saved as GDSII. In the web app, saving is a download.

| Key | Tool | What it does |
| --- | --- | --- |
| <kbd>V</kbd> | Select | Click or drag a box; drag what is selected to move it |
| <kbd>B</kbd> | Box | Drag a box on the chosen layer |
| <kbd>A</kbd> / <kbd>E</kbd> | Paint, Erase | Add to the shapes of a layer, or cut out of them |
| <kbd>O</kbd> | Polygon | Click the corners; <kbd>Enter</kbd> ends it |
| <kbd>P</kbd> | Path | Click along the way; <kbd>U</kbd> and <kbd>D</kbd> change the layer with a via |
| <kbd>C</kbd> | Via | Click to join two layers |
| <kbd>T</kbd> | Label | Click to name a net |
| <kbd>S</kbd> | Device | Place a device of the PDK in the size you type |
| <kbd>I</kbd> | Cell | Place a cell of this layout, of the PDK's libraries or of another file |

To edit a placed cell where it stands, double-click it. The change shows everywhere the cell is used.
The layout has its own undo, and unsaved work is offered again after a crash.

### Run a check

Choose **Inspect > Layout Checks (DRC, LVS)**. The **Layout Checks** panel has one page each for
**DRC**, **LVS** and **Extraction**.

The panel floats at first. The buttons in its header dock it at a side or at the bottom, where it
stays beside the layout as well as beside the schematic.

1. Check the layout. The panel follows what you look at: the layout in front, or the one that
   belongs to the schematic shown. **Open layout** lists every open layout, **Open...** opens
   another, and in the desktop app you can also type a path and press <kbd>Enter</kbd>.
2. Under **Settings**, check the **Cell** (the top cell), the **PDK**, the **PDK root** and the
   **Time limit**. It is 10 minutes at first; the rules of a large layout can take longer.
3. On the DRC page, pick **Rules from** **Magic** or **KLayout**. On the LVS page, pick **Compare
   with** **Magic and Netgen** or **KLayout**. **Against** names the schematic that LVS compares
   the layout with; pick another open schematic there if it is not the right one. When you have
   gone down into a subcircuit, that sheet is compared.
   On the Extraction page, tick **Wire resistance too** to extract resistance as well as
   capacitance.
4. Press **Run DRC**, **Run LVS** or **Extract**. **Stop** ends a run.

When a tool it needs is missing, the panel says so before you run.

Each layout keeps its own results. You can go to another schematic or layout while a check runs;
its results wait with the layout it ran on.

### In the web app

The tools cannot run inside a web page, so the web app sends the check to the
[Local Bridge](/reference/cli/#sim-bridge) on the computer that has the tools and the PDK. Open the
layout in the web app, then run the check as above; the results are the same as in the desktop app.
The PDK's place and the tools are the bridge's own, so the panel does not ask for them. A layout can
have up to 64 MB and must not be compressed.

### Read the results

Each page ends in one of three states: **Passed**, **Problems found**, or **Did not finish**. A run
that did not finish is never shown as clean: something was not checked.

- **DRC:** click a violation in the list to show it on the layout.
- **LVS:** the panel shows the device and net counts on each side; click a difference to select it
  on the schematic. If a note says that a supply such as `VDD` is one net in the layout but several in
  the schematic, the supply symbol is only in your testbench. Open the testbench, go down into the
  cell and run LVS there.
- **Extraction:** **Extracted netlist** shows the netlist with the layout's wires.
  **Simulate Before and After** runs your testbench with and without them and plots both in
  FerroSignal. For this, open a test sheet that holds the symbol of the cell with its supplies and
  signals, and pick the cell's layout under **Open layout**. You can also do this from the Run
  button; see below.

**Tool log** shows what the tool itself printed.

## Simulate with the layout's wires

Open a testbench whose cells have a layout. The arrow at **Run** in the top bar opens a choice:

- **Schematic** simulates the circuit as drawn.
- **With parasitics** takes each ticked cell from its layout, with the capacitance of its wires.
- **Both** runs one after the other and plots them together, labelled `schematic` and `layout`.

Then press **Run**. FerroSchem extracts the wires when the layout is new or has changed, and
simulates. **Stop** ends either step.

The menu lists every cell that has a layout, all ticked. Untick one to simulate it as its schematic. A
cell that is inside the layout of another ticked cell is already part of it. **Wire resistance
too** adds the resistance of the wires, which makes a run slower.

FerroSchem looks for a layout in this order:

1. A layout that is open, with its unsaved changes.
2. `layout/<cell>.gds`, or `layout/<cell>/<cell>.gds`, in the workspace.
3. The folder of the cell's schematic.

The waveforms say what they were made with, such as `ldo: layout, 5.7 pF, LVS not run`. A layout that
does not match its schematic is simulated too, so look at the LVS result. When the layout changes
later, a note offers to run again.

Starting values (`.nodeset`, `.ic`) and measurements of a net inside the cell are moved to the same net in
the layout. When the layout has no name for it, a note lists what was left out. A circuit with more
than one stable state can then settle in another one than the schematic, so compare the two.

Parts with `lvs_ignore`, such as a capacitor on the board, are not on the chip. They stay in the
simulation, but the net they connect to must be a pin of the cell.

In the web app, open the layouts first. Extracting needs the
[Local Bridge](/reference/cli/#sim-bridge).

## On the command line

### Look at a layout

```sh
ferroschem-cli layout inspect inv.gds --pdk sky130A
ferroschem-cli layout render inv.gds --pdk sky130A -o inv.png
```

`inspect` lists the cell's size and layers, and `--cells` lists every cell in the file. `render` draws a
cell to PNG or SVG. For a file with many cells, pick one with `--cell <name>`.

### DRC

```sh
ferroschem-cli drc inv.gds --pdk sky130A
ferroschem-cli drc inv.mag --pdk sky130A --tool magic --render drc.png
```

KLayout is the default for GDSII files and Magic for `.mag` files. The two tools do not check
exactly the same rules, so run both before you send a chip out. `--render` draws the layout with the
violations marked.

### LVS

```sh
ferroschem-cli lvs comparator.mag comparator.sch --pdk sky130A
ferroschem-cli lvs comparator.gds comparator.sch --pdk gf180mcuD --tool klayout
```

With the default, Magic works out the circuit from the layout, FerroSchem writes the netlist of the
schematic, and Netgen compares the two. `--tool klayout` runs the PDK's own KLayout LVS deck
instead. You can give a SPICE file in place of the schematic. A mismatch is one of these:

| Kind | Usual cause |
| --- | --- |
| `property` | A size was changed on one side only |
| `pin` | A label is missing, misspelt or on the wrong layer |
| `device` | A part was forgotten |
| `net` | A wrong connection. One mistake can show up as several nets, so start with the one that has the fewest connections |

For SKY130, put each pin's label on the metal's *pin* layer, such as `met1.pin` 68/16 or `li1.pin` 67/16.
Magic takes a label on the metal itself (68/20) as the name of a net, not as a pin.

For parts that exist only for simulation, such as an estimated wire capacitor, set the property
`lvs_ignore=open` to leave the part out or `lvs_ignore=short` to join its pins.

### Extraction

```sh
ferroschem-cli pex ringosc.mag --pdk sky130A -o ringosc_pex.spice
ferroschem-cli pex ringosc.mag --pdk sky130A --testbench tb.sch --tran 10p,120n \
  --signals "v(out)" --plot before_after.svg
```

The first command writes a netlist with the wires' capacitance. The second simulates your testbench with
and without it and plots both. Add `--resistance` to include the wires' resistance too; the simulation
takes longer.

### Clean, not clean, or not finished

A tool that stops early can look like a clean result. FerroSchem reports that as its own case:

| Exit code | DRC | LVS |
| --- | --- | --- |
| 0 | No violations | The circuits match |
| 2 | Violations found | A mismatch |
| 1 | The check did not finish | The check did not finish |

Every option is in the [command-line reference](/reference/cli/#drc-lvs-and-pex).

## Known limits

- The checks read `.gds` and `.mag` files. Unpack a `.gds.gz` file to `.gds` before checking it;
  the viewer opens it as it is. OASIS files are not supported yet.
- Magic does not extract every GF180MCU device, such as its n-well resistor, so a design that uses
  one cannot match through Magic and Netgen. Use `--tool klayout` for it.
- Magic can report `rpm.1` for SKY130's narrow poly resistors although they keep to the rules. If
  KLayout reports no violation there, it is a false alarm.
- The GF180MCU rule deck for KLayout needs KLayout 0.30 or newer.
