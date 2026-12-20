---
title: Work with xschem files
description: Open xschem schematics and symbols, use their libraries and PDKs, and save back to xschem.
---

FerroSchem reads and writes xschem's `.sch` schematics and `.sym` symbols, so you can open an
existing xschem project, edit it and hand it back. FerroSchem is a separate project, not
affiliated with the xschem project.

## Open a file

Press <kbd>Ctrl</kbd>+<kbd>O</kbd> and pick a `.sch`, `.sym`, `.fsch` or `.fsym` file. Each
file opens in a tab of its own.

To save under a new name, press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> and pick either
format: `.fsch` for FerroSchem's own, or `.sch` for xschem.

## Where symbols come from

FerroSchem looks for a symbol in three places, in this order:

1. **The project:** symbols and subcircuit sheets that sit with your design. These win over
   anything with the same name further down.
2. **PDKs and your library folders:** open-source PDKs under `$PDK_ROOT`, the folders in
   `$XSCHEM_LIBRARY_PATH`, and any folder you pass with `--lib`.
3. **Built-in parts:** 55 basic parts that are always there, such as resistors, capacitors,
   sources, diodes, transistors, an ideal op-amp, behavioural blocks, digital gates, supplies and
   pins, and 30 starter models of everyday components.

PDK libraries are read only when a symbol from them is first used, so a large PDK does not slow
down start-up. [Set up a PDK](/guides/pdks/) shows how to add one.

## xschemrc and project settings

xschem keeps project settings in an `xschemrc` file. FerroSchem reads it to find libraries and
settings, and can turn it into a `ferroschem.toml` for you.

On the command line:

- `--rcfile <path>` uses a given `xschemrc`.
- `--project <path>` points at the project folder.
- `--no-rcfile` ignores any `xschemrc`.

```sh
ferroschem-cli netlist inverter.sch --rcfile ~/designs/xschemrc -o inverter.spice
```

## Convert between formats

The `export` command converts a file without opening the app:

```sh
# xschem to FerroSchem's own format
ferroschem-cli export amp.sch -o amp.fsch --format native

# and back
ferroschem-cli export amp.fsch -o amp.sch --format xschem
```

## Netlists match xschem

FerroSchem's SPICE netlists are compared against xschem's own output in its test suite, for flat
and hierarchical designs.

Two xschem features are not supported yet, and FerroSchem warns when a design uses them instead of
writing a different netlist without a word: a `bus_replacement_char` other than the default, and
generator symbols whose script uses `@lab`.
