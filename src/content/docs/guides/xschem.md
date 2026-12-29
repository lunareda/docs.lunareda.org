---
title: Work with xschem files
description: Open xschem schematics and symbols, use their libraries and PDKs, and save back to xschem.
---

LunarSchem reads and writes xschem's `.sch` schematics and `.sym` symbols, so you can open an
existing xschem project, edit it and hand it back. LunarSchem is a separate project, not
affiliated with the xschem project.

## Open a file

Press <kbd>Ctrl</kbd>+<kbd>O</kbd> and pick a `.sch`, `.sym`, `.lsch` or `.lsym` file. Each
file opens in a tab of its own.

To save under a new name, press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> and pick either
format: `.lsch` for LunarSchem's own, or `.sch` for xschem.

## Where symbols come from

LunarSchem looks for a symbol in three places, in this order:

1. **The project:** symbols and subcircuit sheets that sit with your design. These win over
   anything with the same name further down.
2. **PDKs and your library folders:** open-source PDKs under `$PDK_ROOT`, the folders in
   `$XSCHEM_LIBRARY_PATH`, and any folder you pass with `--lib`.
3. **Built-in parts:** 55 basic parts that are always there, such as resistors, capacitors,
   sources, diodes, transistors, an ideal op-amp, behavioural blocks, digital gates, supplies and
   pins, and 30 starter models of everyday components.

PDK libraries are read only when a symbol from them is first used, so a large PDK does not slow
down start-up. [Set up a PDK](/guides/pdks/) shows how to add one.

## Parts of xschem's own library

A design does not need xschem on your computer. LunarSchem knows most parts of xschem's `devices` library:

- **Parts with a line in the netlist**, such as `simulator_commands`, `parax_cap` and `nmos4`, write the same line as in
  xschem. A command block for another simulator stays out.
- **Parts that only show something in xschem**, such as `ngspice_probe` and `title-3`, are drawn as a box with their name.
- **26 rarely used parts**, such as `short`, `crystal` and `vcr`, are not known. LunarSchem names the part in an error, because
  the circuit would be wrong without it. With xschem installed, its own file is used.

When the file of one of your own cells is missing and the cell has the name of such a part, for example `scope.sym`,
LunarSchem uses the part and warns you.

## xschemrc and project settings

xschem keeps project settings in an `xschemrc` file. LunarSchem reads it to find libraries and
settings, and can turn it into a `lunarschem.toml` for you.

On the command line:

- `--rcfile <path>` uses a given `xschemrc`.
- `--project <file>` uses the settings of this `lunarschem.toml`. Name the file, not its folder.
- `--no-rcfile` ignores any `xschemrc`.

Change the names to those of your own files:

```sh
lunarschem-cli netlist inverter.sch --rcfile ~/designs/xschemrc -o inverter.spice
```

## Export a design for xschem

**File > Export for xschem...** writes the whole design in xschem's format: the top sheet, every
sheet below it and every symbol they use, in one folder that xschem opens by itself. The desktop app
asks where to put the folder and never writes over an earlier export. The web app downloads the
folder as a zip.

Open the top `.sch` file from inside that folder. Parts of a PDK stay references to the PDK's own
xschem library, so start xschem with the PDK's `xschemrc`.

**Save As** with a `.sch` name writes only the sheet shown, for use beside files you already have.

## Convert between formats

The `export` command converts a file without opening the app:

```sh
# xschem to LunarSchem's own format
lunarschem-cli export amp.sch -o amp.lsch --format native

# and back
lunarschem-cli export amp.lsch -o amp.sch --format xschem

# the whole design, in a new folder
lunarschem-cli export amp.lsch -o amp_xschem --format xschem-project
```

## Netlists match xschem

LunarSchem's SPICE netlists are compared against xschem's own output in its test suite, for flat
and hierarchical designs.

Two xschem features are not supported yet, and LunarSchem warns when a design uses them instead of
writing a different netlist without a word: a `bus_replacement_char` other than the default, and
generator symbols whose script uses `@lab`.
