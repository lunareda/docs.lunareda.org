---
title: Commands
description: Every FerroSchem command, the same ones the app, the command line, scripts and AI agents use.
---

Everything you do in FerroSchem is a command with a name such as `sch.wire.add`. The app, the
command line, Lua and Tcl scripts, the Python package and AI agents all run the same commands,
so anything you can click you can also script.

## Run a command

From the command line, `exec` runs one or more commands on a file and can save the result:

```sh
ferroschem-cli exec inverter.fsch \
  --cmd sch.wire.add '{"a": [0, 0], "b": [100, 0]}' \
  --cmd erc.run \
  -o inverter.fsch
```

`cmd.list` prints every command with the parameters it takes, as a JSON schema:

```sh
ferroschem-cli exec --new --cmd cmd.list --json
```

In the app, press <kbd>S</kbd> for the command palette and search by name.

Commands marked **edits** change the document and can be undone.

## Command list

| Command | What it does | |
| --- | --- | --- |
| `cmd.list` | List Commands |  |

## Documents

| Command | What it does | |
| --- | --- | --- |
| `doc.new` | New Blank Document | edits |
| `doc.load` | Load Document | edits |
| `doc.netlist_block.set` | Set Document Netlist Block | edits |
| `doc.netlist_block.remove` | Remove Document Netlist Block | edits |
| `doc.export` | Export Document |  |
| `doc.grid.set` | Configure Grid & Snap |  |
| `doc.find` | Find Across Sheet / Hierarchy |  |
| `doc.replace` | Find & Replace Across Sheet / Hierarchy | edits |
| `doc.referenced_symbols` | List Referenced Symbols |  |
| `doc.instances` | List Instances |  |
| `doc.sheets.unsaved` | List Unsaved Subcircuit Sheets |  |
| `doc.sheets.mark_saved` | Mark Subcircuit Sheets Saved |  |
| `doc.subcircuit_refs` | List Missing Subcircuit Sheets and Symbols |  |

## Schematic editing

| Command | What it does | |
| --- | --- | --- |
| `sch.wire.count` | Count Wires |  |
| `sch.wire.add` | Add Wire | edits |
| `sch.wire.move` | Move Wires | edits |
| `sch.wire.delete` | Delete Wires | edits |
| `sch.instance.place` | Place Instance | edits |
| `sch.instance.move` | Move Instances | edits |
| `sch.instance.rotate` | Rotate Instances | edits |
| `sch.instance.flip` | Flip Instances | edits |
| `sch.instance.delete` | Delete Instances | edits |
| `sch.prop.set` | Set Property | edits |
| `sch.prop.remove` | Remove Property | edits |

## Selection

| Command | What it does | |
| --- | --- | --- |
| `sel.get` | Get Selection |  |
| `sel.set` | Set Selection |  |
| `sel.clear` | Clear Selection |  |
| `sel.all` | Select All |  |
| `sel.box` | Select By Box |  |

## Edit and history

| Command | What it does | |
| --- | --- | --- |
| `edit.delete` | Delete Selection | edits |
| `edit.copy` | Copy Selection |  |
| `edit.cut` | Cut Selection | edits |
| `edit.paste` | Paste Clipboard Snippet | edits |
| `edit.duplicate` | Duplicate Selection | edits |
| `edit.rotate` | Rotate Selection | edits |
| `edit.flip` | Flip Selection | edits |
| `edit.move` | Move Selection | edits |
| `edit.batch` | Run Atomic Edit Batch | edits |
| `edit.undo` | Undo | edits |
| `edit.redo` | Redo | edits |
| `edit.history.list` | List History Snapshots |  |
| `edit.history.goto` | Jump To History Snapshot | edits |

## Drawing shapes and text

| Command | What it does | |
| --- | --- | --- |
| `gfx.line.add` | Add Graphic Line | edits |
| `gfx.line.update` | Update Graphic Line | edits |
| `gfx.line.delete` | Delete Graphic Lines | edits |
| `gfx.rect.add` | Add Graphic Rectangle | edits |
| `gfx.rect.update` | Update Graphic Rectangle | edits |
| `gfx.rect.delete` | Delete Graphic Rectangles | edits |
| `gfx.arc.add` | Add Graphic Arc / Circle | edits |
| `gfx.arc.update` | Update Graphic Arc / Circle | edits |
| `gfx.arc.delete` | Delete Graphic Arcs | edits |
| `gfx.polygon.add` | Add Graphic Polygon / Polyline | edits |
| `gfx.polygon.update` | Update Graphic Polygon / Polyline | edits |
| `gfx.polygon.delete` | Delete Graphic Polygons | edits |
| `gfx.text.add` | Add Graphic Text | edits |
| `gfx.text.update` | Update Graphic Text | edits |
| `gfx.text.delete` | Delete Graphic Texts | edits |

## Symbols

| Command | What it does | |
| --- | --- | --- |
| `sym.pin.add` | Add Symbol Pin | edits |
| `sym.pin.update` | Update Symbol Pin | edits |
| `sym.pin.move` | Move Symbol Pins | edits |
| `sym.pin.delete` | Delete Symbol Pins | edits |
| `sym.pin.reorder` | Reorder Symbol Pins | edits |
| `sym.generate_from_schematic` | Make Symbol from Schematic |  |

## Libraries

| Command | What it does | |
| --- | --- | --- |
| `lib.register_symbol` | Register Library Symbol |  |
| `lib.register_schematic` | Register Library Schematic |  |
| `lib.register_generator` | Register Generator Script |  |
| `lib.list` | List Component Libraries |  |
| `lib.search` | Search Component Libraries |  |
| `lib.inspect` | Inspect Library Component |  |

## Hierarchy

| Command | What it does | |
| --- | --- | --- |
| `hier.descend` | Descend Into Subcircuit |  |
| `hier.ascend` | Ascend To Parent Sheet |  |
| `hier.navigate` | Navigate To Hierarchy Path |  |

## Nets

| Command | What it does | |
| --- | --- | --- |
| `net.list` | List Nets & Ports |  |
| `net.inspect` | Inspect Net |  |
| `net.highlight.add` | Highlight Net |  |
| `net.highlight.remove` | Unhighlight Net |  |
| `net.highlight.clear` | Clear Net Highlights |  |
| `net.highlight.list` | List Highlighted Nets |  |

## Checks

| Command | What it does | |
| --- | --- | --- |
| `erc.run` | Run Electrical Rule Check (ERC) |  |

## Netlists

| Command | What it does | |
| --- | --- | --- |
| `netlist.spice` | Generate SPICE Netlist |  |
| `netlist.verilog` | Generate Verilog Netlist |  |
| `netlist.vhdl` | Generate VHDL Netlist |  |

## Rendering

| Command | What it does | |
| --- | --- | --- |
| `view.render` | Render SVG / PNG |  |

## Simulation

| Command | What it does | |
| --- | --- | --- |
| `sim.config.get` | Get Simulation Config |  |
| `sim.config.set` | Set Simulation Config |  |
| `sim.prepare` | Prepare SPICE Simulation Deck |  |
| `sim.run` | Run SPICE Simulation |  |
| `sim.load_raw` | Load Simulation .raw Data |  |
| `sim.clear` | Clear Simulation Results |  |
| `sim.corners.list` | List Simulation Corners |  |
| `sim.corners.set` | Set Simulation Corners |  |
| `sim.corners.prepare` | Prepare Multi-Corner SPICE Decks |  |
| `sim.corners.run` | Run Multi-Corner Simulation |  |
| `sim.signals` | List Simulation Signals |  |
| `sim.sample` | Sample Simulation Waveform |  |
| `sim.measure` | Measure Waveform Metrics |  |
| `sim.plot.render` | Render Waveform Plot |  |
| `sim.op.summary` | Operating Point Summary |  |
| `sim.behavioral.presets` | List Behavioral B-Source Presets |  |
| `sim.behavioral.validate` | Validate Behavioral B-Source Equation |  |
| `sim.behavioral.place` | Place Behavioral Block | edits |
| `sim.veriloga.inspect` | Inspect Verilog-A Module & Generate OSDI Symbol |  |
| `sim.veriloga.compile` | Compile Verilog-A (.va) via OpenVAF to OSDI |  |
| `sim.xspice.compile` | Compile XSPICE Code Model (.cm) |  |

## Layout checks

See [Check a layout](/guides/layout/).

| Command | What it does | |
| --- | --- | --- |
| `layout.load` | Load Layout |  |
| `layout.inspect` | Inspect Layout |  |
| `layout.render` | Render Layout |  |
| `layout.close` | Close Layout |  |
| `verify.drc.klayout` | Run DRC with KLayout |  |
| `verify.drc.magic` | Run DRC with Magic |  |
| `verify.lvs.run` | Run LVS with Magic and Netgen |  |
| `verify.pex.extract` | Extract Parasitics with Magic |  |
| `verify.pex.simulate` | Simulate With and Without the Layout's Wires |  |

## AI review

| Command | What it does | |
| --- | --- | --- |
| `ai.config.get` | Get AI Review Config |  |
| `ai.config.set` | Set AI Review Config |  |
| `ai.proposal.stage` | Stage AI Edit Proposal |  |
| `ai.proposal.list` | List Staged AI Proposals |  |
| `ai.proposal.approve` | Approve Staged AI Proposal | edits |
| `ai.proposal.reject` | Reject Staged AI Proposal |  |

## Project settings

| Command | What it does | |
| --- | --- | --- |
| `project.config.get` | Get Project Configuration |  |
| `project.config.load_toml` | Load ferroschem.toml Configuration |  |
| `project.config.load_xschemrc` | Load Legacy xschemrc Configuration |  |
| `project.migrate_xschemrc` | Migrate xschemrc to ferroschem.toml |  |

## Scripting

| Command | What it does | |
| --- | --- | --- |
| `script.eval` | Evaluate Script (Lua / Tcl) | edits |

## App window

| Command | What it does | |
| --- | --- | --- |
| `ui.layout.reset` | Reset Layout |  |
