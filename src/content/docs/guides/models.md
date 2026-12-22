---
title: External component models
description: Import SPICE model files from part makers and websites, check them in a test circuit, and use them as parts.
---

Part makers and websites publish SPICE models of their diodes, transistors, op-amps and regulators.
FerroSchem imports such a file, checks it, adapts it for ngspice where it safely can, and turns each
model into a part you can place.

## The starter library

Before you import anything, look in the component picker (<kbd>A</kbd>) under **starter**: 30
general-purpose parts with models made for FerroSchem, such as small-signal and rectifier diodes,
LEDs, Zener diodes, transistors, MOSFETs, op-amps, a comparator, a 555 timer, linear regulators and
a shunt reference. Their values follow typical public data sheets, and FerroSchem's tests check
them against those numbers.

## Import a model file

1. Choose **Edit > Import Model File...** and pick the file: a `.lib`, `.mod`, `.cir`, `.sub` or
   similar text file, or a `.zip` that holds one. You can also drop the text file on the window.
2. The **Import Model File** dialog shows what the file holds:
   - **Model:** the models in the file; pick one to look at.
   - **Problems:** anything that stops it from working, line by line.
   - **Changes for ngspice:** rewrites the file needs. Exact ones are applied for you;
     approximate ones are applied only if you tick them. Your original file is never changed.
   - **Pin order:** what each pin does, in the order the file lists them. Check it against the
     data sheet.
   - **Included Files:** the files the model includes, and where they were found.
3. Press **Test Model** to try it in a small circuit made for its kind of part: a follower for an
   op-amp, a forward sweep for a diode, a transfer sweep for a transistor, a load step for a
   regulator. The dialog says whether it passed, and if not, the likely cause. Testing needs
   ngspice; you can import without it.
4. **Review Import** shows what will be added; **Import** adds it.

Each imported model becomes a part under **Downloaded** in the component picker, ready to place. The part carries
the model text, so a netlist that uses it is complete on its own and also simulates in the web
app.

## Files a model includes

A model often includes other files with `.include` or `.lib`. FerroSchem looks for them in the
model's own folder or zip and in your project's folders. For any other path:

- **Allow Reading This File** reads it from where the model points (desktop only).
- **Add File…** lets you pick the file yourself, for example when it sits somewhere else.
- **Add File That Defines It…** adds the file for a model that no file defines.

## What FerroSchem refuses

To keep a model file from doing more than describe a part, the import refuses files that run
simulator commands, start programs, load code, or include files outside the model's folder without
your say. Each refusal names its line. Encrypted model bodies cannot be read by ngspice, and the
dialog says so.

## Licences

The dialog records each file's licence: open, under its maker's own terms, or unknown. A model
under its maker's terms is for use on your computer; keep it out of shared repositories.
The app keeps imported models with its own settings, not in your design's folder, so committing the
design does not share them.

## Let the AI find a model

With [AI features](/guides/agents/) on, you can ask the assistant to find a model for a part. The
assistant looks it up with its own tools and asks FerroSchem to download the file. FerroSchem never
searches the web itself, and every download waits for you:

1. A card in the chat shows the address, the site and the assistant's reason, with **Allow**,
   **Allow and add site** and **Refuse**.
2. Allowed downloads go to a quarantine folder, are checked by their content (model text up to
   5 MB, zip archives up to 20 MB; web pages and programs are refused), and are summarised for the
   assistant. It never sees the file's text.
3. The finished card has an **Import** button that opens the Import Model File dialog on the file.

Downloads come only from `https` sites on an editable list, in **Preferences > AI > Model
downloads**. An address on another site needs **Allow and add site**. In the web app, downloads go
through the [Local Bridge](/reference/cli/#sim-bridge); without it, download the file yourself and
import it.

## Manage imported models

Imported models are kept between sessions. **Home > Libraries** lists the **Downloaded** library, and the
`model.list` and `model.remove` [commands](/reference/commands/#models) list and remove them.
