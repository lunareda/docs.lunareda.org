---
title: Commands
description: Every FerroSchem command, the same ones the app, the command line, scripts and AI agents use.
---

Everything you do in FerroSchem is a command with a name such as `sch.wire.add`. The app, the
command line, Lua and Tcl scripts, the Python package and AI agents all run the same commands,
so anything you can click you can also script. This page lists all 245 commands in FerroSchem
0.1.0.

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

In the app, press <kbd>Ctrl</kbd>+<kbd>K</kbd> for the command palette and search by name.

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
| `doc.export_xschem` | Export Design for xschem |  |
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
| `sch.wire.label` | Add Net Label | edits |
| `sch.wire.move` | Move Wires | edits |
| `sch.wire.delete` | Delete Wires | edits |
| `sch.instance.place` | Place Instance | edits |
| `sch.instance.move` | Move Instances | edits |
| `sch.instance.rotate` | Rotate Instances | edits |
| `sch.instance.flip` | Flip Instances | edits |
| `sch.instance.delete` | Delete Instances | edits |
| `sch.instance.move_label` | Move Component Label | edits |
| `sch.instance.reset_labels` | Reset Component Label Positions | edits |
| `sch.instance.set_label_visibility` | Show/Hide Component Labels | edits |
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

See [Undo history and recovery](/guides/history/).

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
| `edit.history.diff` | Diff History Snapshots |  |
| `edit.history.bookmark` | Bookmark History Snapshot |  |
| `edit.history.restore` | Restore History Snapshot as New Edit | edits |
| `edit.history.restore_branch` | Recover Overwritten History Branch | edits |
| `edit.history.export` | Export History For Keeping |  |
| `edit.history.import` | Import Kept History |  |
| `edit.history.clear` | Clear History |  |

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
| `sch.subcircuit.make` | Make Subcircuit | edits |
| `sch.subcircuit.dissolve` | Dissolve Subcircuit | edits |

## Nets

| Command | What it does | |
| --- | --- | --- |
| `net.list` | List Nets & Ports |  |
| `net.inspect` | Inspect Net |  |
| `net.highlight.add` | Highlight Net |  |
| `net.highlight.remove` | Unhighlight Net |  |
| `net.highlight.clear` | Clear Net Highlights |  |
| `net.highlight.list` | List Highlighted Nets |  |
| `net.highlight.boundary` | Highlight Analog and Digital Boundary Nets |  |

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

## Rendering and view

| Command | What it does | |
| --- | --- | --- |
| `view.render` | Render SVG / PNG |  |
| `view.compact_helpers` | Compact Helper Blocks |  |

## Simulation

See [Simulate with ngspice](/guides/simulation/).

| Command | What it does | |
| --- | --- | --- |
| `sim.config.get` | Get Simulation Config |  |
| `sim.config.set` | Set Simulation Config |  |
| `sim.prepare` | Prepare SPICE Simulation Deck |  |
| `sim.run` | Run SPICE Simulation |  |
| `sim.load_raw` | Load Simulation .raw Data |  |
| `wave.load` | Load Waveform File (.raw, .vcd, .fst) |  |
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
| `sim.layouts.list` | List the Cells That Have a Layout |  |

## Models

See [External component models](/guides/models/).

| Command | What it does | |
| --- | --- | --- |
| `model.inspect` | Inspect External SPICE Model File |  |
| `model.convert` | Convert External SPICE Model for ngspice |  |
| `model.validate` | Test External SPICE Model in a Small Circuit |  |
| `model.validate.judge` | Judge a Model Test Circuit Run |  |
| `model.import` | Import External SPICE Model as Symbols |  |
| `model.list` | List Imported External Models |  |
| `model.remove` | Remove Imported External Models |  |
| `model.fetch.request` | Ask to Download a Model File |  |
| `model.fetch.list` | List Model Downloads |  |
| `model.fetch.status` | Show a Model Download |  |
| `model.fetch.approve` | Allow a Model Download |  |
| `model.fetch.reject` | Refuse a Model Download |  |
| `model.sources.list` | List Model Download Sites |  |
| `model.sources.set` | Set Model Download Sites |  |

## Verilog and VHDL

See [Verilog and VHDL](/guides/digital/).

| Command | What it does | |
| --- | --- | --- |
| `hdl.sources.list` | List Verilog and VHDL Sources |  |
| `hdl.inspect` | Show a Module's Ports and Parameters |  |
| `hdl.source.read` | Read a Verilog or VHDL Source |  |
| `hdl.source.edit` | Edit a Verilog or VHDL Source |  |
| `hdl.outline` | List What Sources Declare |  |
| `hdl.definition` | Find Where a Name Is Declared |  |
| `hdl.rename` | Rename a Name in the Sources |  |
| `hdl.format` | Format a Verilog Source |  |
| `hdl.lint` | Check HDL Sources |  |
| `hdl.test.run` | Run Every Testbench |  |
| `hdl.sim.prepare` | Prepare a Digital Simulation |  |
| `hdl.sim.run` | Run a Digital Simulation |  |
| `hdl.symbol.generate` | Make a Symbol from a Module |  |
| `hdl.schematic.make` | Draw a Schematic from a Verilog Module |  |
| `hdl.layout.run` | Make a Layout from Verilog |  |
| `hdl.layout.status` | Show How Layouts Can Be Made Here |  |
| `hdl.layout.report` | Show the Results of the Last Layout Run |  |
| `hdl.layout.find` | Find Nets and Cells of a Made Layout by Name |  |
| `hdl.layout.at` | Name the Net and Cell at a Place of a Made Layout |  |
| `hdl.path.find` | Find Where a Signal Path Is Declared |  |
| `hdl.path.list` | List What a Name Is Called in the Design |  |
| `hdl.sim.status` | Show Digital Simulators |  |

## Layout checks

See [Draw and check a layout](/guides/layout/).

| Command | What it does | |
| --- | --- | --- |
| `layout.load` | Load Layout |  |
| `layout.inspect` | Inspect Layout |  |
| `layout.render` | Render Layout |  |
| `layout.close` | Close Layout |  |
| `verify.drc.klayout` | Run DRC with KLayout |  |
| `verify.drc.magic` | Run DRC with Magic |  |
| `verify.lvs.run` | Run LVS |  |
| `verify.pex.extract` | Extract Parasitics with Magic |  |
| `verify.pex.simulate` | Simulate With and Without the Layout's Wires |  |
| `verify.pex.decks` | Testbench With and Without the Extracted Wires |  |

## Drawing layouts

These draw and change a layout that `layout.new` started or `layout.load` opened. A layout has an undo of its own: go back with
`layout.undo`, not with the undo of the schematic. Sizes and places are in micrometres. See
[Draw or change a layout](/guides/layout/#draw-or-change-a-layout).

| Command | What it does | |
| --- | --- | --- |
| `layout.new` | New Layout |  |
| `layout.export` | Export Layout |  |
| `layout.info` | Layout State |  |
| `layout.undo` | Undo Layout Edit |  |
| `layout.redo` | Redo Layout Edit |  |
| `layout.batch` | Several Edits | edits |
| `layout.grid.set` | Set Grid |  |
| `layout.cell.add` | Add Cell | edits |
| `layout.cell.open` | Open Cell |  |
| `layout.cell.rename` | Rename Cell | edits |
| `layout.cell.delete` | Delete Cell | edits |
| `layout.cell.group` | Make Cell from Selection | edits |
| `layout.cell.ungroup` | Take Apart | edits |
| `layout.layer.add` | Add Layer | edits |
| `layout.shape.add` | Add Shape | edits |
| `layout.shape.set` | Change Shape | edits |
| `layout.library.find` | Find Library Cells |  |
| `layout.instance.add` | Place Cell | edits |
| `layout.instance.set` | Change Placement | edits |
| `layout.items` | List Items |  |
| `layout.select.set` | Select |  |
| `layout.select.at` | Select at Point |  |
| `layout.select.box` | Select in Box |  |
| `layout.select.all` | Select All |  |
| `layout.edit.move` | Move | edits |
| `layout.edit.copy` | Copy | edits |
| `layout.clip.copy` | Copy to Clipboard |  |
| `layout.clip.paste` | Paste | edits |
| `layout.edit.turn` | Rotate or Mirror | edits |
| `layout.edit.delete` | Delete | edits |
| `layout.edit.layer` | Change Layer | edits |
| `layout.paint` | Paint | edits |
| `layout.erase` | Erase | edits |
| `layout.edit.merge` | Merge | edits |
| `layout.edit.combine` | Combine Shapes | edits |
| `layout.edit.size` | Grow or Shrink | edits |
| `layout.edit.align` | Align | edits |
| `layout.edit.spread` | Space Evenly | edits |
| `layout.layer.combine` | Combine Layers | edits |
| `layout.tech.info` | PDK Rules |  |
| `layout.check` | Live DRC |  |
| `layout.probe` | Find in Schematic |  |
| `layout.device.add` | Add Device | edits |
| `layout.device.set` | Change Device | edits |
| `layout.devices.update` | Update Devices | edits |
| `layout.devices.place` | Place Devices | edits |
| `layout.ring.add` | Add Guard Ring | edits |
| `layout.tech.set` | Set PDK |  |
| `layout.via.add` | Add Via | edits |
| `layout.wire.add` | Add Wire | edits |

## AI review

See [Use your own AI agent](/guides/agents/).

| Command | What it does | |
| --- | --- | --- |
| `ai.config.get` | Get AI Review Config |  |
| `ai.config.set` | Set AI Review Config |  |
| `ai.proposal.stage` | Stage AI Edit Proposal |  |
| `ai.proposal.list` | List Staged AI Proposals |  |
| `ai.proposal.approve` | Approve Staged AI Proposal | edits |
| `ai.proposal.reject` | Reject Staged AI Proposal |  |

## Workspaces and tools

See [Workspaces](/guides/workspaces/) and [Toolchains](/toolchains/).

| Command | What it does | |
| --- | --- | --- |
| `workspace.info` | Workspace Information |  |
| `workspace.load` | Load Workspace from Files |  |
| `workspace.close` | Close Workspace |  |
| `workspace.trust_tools` | Trust Workspace Tool Paths |  |
| `workspace.settings` | Workspace Settings |  |
| `workspace.check` | Check Workspace |  |
| `tools.status` | Tool Paths in Use |  |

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

## Updates

See [Updates](/install/updates/).

| Command | What it does | |
| --- | --- | --- |
| `app.update.check` | Check for Updates |  |
| `app.update.status` | Update Status |  |
| `app.update.download` | Download Update |  |
| `app.update.cancel` | Cancel Update Download |  |
| `app.update.install` | Install Update and Restart |  |
| `app.update.skip` | Skip This Update |  |
| `app.update.auto_check` | Check for Updates Automatically |  |

## App window

| Command | What it does | |
| --- | --- | --- |
| `ui.layout.reset` | Reset Layout |  |
