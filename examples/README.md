# Designs of the tutorials

The finished designs of the step-by-step tutorials on [docs.ferromicro.org](https://docs.ferromicro.org/start/tutorials/).
Open one beside yours to compare, or to start from a later step.

| Folder | Tutorial | What is in it |
| :--- | :--- | :--- |
| `inverter/` | [Your first schematic](https://docs.ferromicro.org/start/first-schematic/) | The inverter, without the analysis that the tutorial adds |
| `my-amp/` | [Analog](https://docs.ferromicro.org/start/analog-amplifier/) | The amplifier, its symbol, test sheet and layout |
| `my-pwm/` | [Digital](https://docs.ferromicro.org/start/digital-pwm/) and [mixed](https://docs.ferromicro.org/start/mixed-led-driver/) | The Verilog block with its tests and layout, and the chip made from it: schematic, symbol, test sheet and layout |

`my-amp` and `my-pwm` are workspaces: open the folder with **Home > Workspace > Open Workspace...**. They need the SKY130 PDK.

Both layouts are DRC clean with Magic and KLayout, and match their schematics (LVS with Netgen).

The designs are licensed under GPL-3.0-or-later.

Bigger designs, with specifications and results, are in
[ferroschem-examples](https://github.com/ferromicro/ferroschem-examples).
