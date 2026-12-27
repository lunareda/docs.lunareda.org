# Designs of the tutorials

The finished designs of the step-by-step tutorials on [docs.lunareda.org](https://docs.lunareda.org/start/tutorials/).
Open one beside yours to compare, or to start from a later step.

| Folder | Tutorial | What is in it |
| :--- | :--- | :--- |
| `inverter/` | [Your first schematic](https://docs.lunareda.org/start/first-schematic/) | The inverter, without the analysis that the tutorial adds |
| `my-amp/` | [Analog](https://docs.lunareda.org/start/analog-amplifier/) | The amplifier, its symbol, test sheet and layout |
| `my-pwm/` | [Digital](https://docs.lunareda.org/start/digital-pwm/) and [mixed](https://docs.lunareda.org/start/mixed-led-driver/) | The Verilog block with its tests and layout, and the chip made from it: schematic, symbol, test sheet and layout |

`my-amp` and `my-pwm` are workspaces: open the folder with **Home > Workspace > Open Workspace...**. They need the SKY130 PDK.

Both layouts are DRC clean with Magic and KLayout, and match their schematics (LVS with Netgen).

The designs are licensed under GPL-3.0-or-later.

The layouts in `my-pwm/` include standard cells from the SkyWater SKY130 PDK (`sky130_fd_sc_hd`),
Copyright 2020 The SkyWater PDK Authors, licensed under the Apache License 2.0
([LICENSE-SKY130](LICENSE-SKY130)). They are copied unchanged from the PDK.

Bigger designs, with specifications and results, are in
[lunarschem-examples](https://github.com/lunareda/lunarschem-examples).
