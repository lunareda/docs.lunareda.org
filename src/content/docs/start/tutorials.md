---
title: Tutorials and examples
description: Walk-throughs and example designs for learning FerroSchem, from a first inverter to a SKY130 buck converter.
---

## Start here

- [Your first schematic](/start/first-schematic/): draw a CMOS inverter, check it, simulate it and
  read the result.
- [Analog: an amplifier, from schematic to layout](/start/analog-amplifier/): make a workspace, simulate
  an amplifier over corners, draw its layout and check it.
- [Digital: a PWM block, from Verilog to layout](/start/digital-pwm/): write a block in Verilog, test it, read its
  waveforms and make a chip layout from it.
- [Mixed: Verilog and transistors in one chip](/start/mixed-led-driver/): put that block beside a transistor stage,
  simulate both at once and check the chip's layout.

Each one has its finished design to download. They are also in the folder
[examples](https://github.com/ferromicro/docs.ferromicro.org/tree/main/examples) of the docs on GitHub.

## Examples in the app

**Home > Examples** has 17 ready-made designs to open, study and change. Filter them by level,
**Basic**, **Intermediate** or **Advanced**, and by kind: **Analog**, **IC**, **Digital**,
**Mixed-Signal** and **Symbol**. The examples are checked with the electrical rules check and
ngspice in FerroSchem's own tests, so the circuits among them are ready to simulate with
<kbd>F5</kbd>.

## A full design: a SKY130 buck converter

The FerroSchem repository has a tutorial workspace for a synchronous buck converter in the
SkyWater SKY130 process. It starts by characterising the transistors and works toward a
closed-loop converter whose control blocks are digital, simulated together with the analog parts:
[tutorial/sky130-buck-converter](https://github.com/ferromicro/ferroschem/tree/main/tutorial/sky130-buck-converter).

It needs the full `sky130A` PDK ([PDKs with ciel](/guides/pdks/#download-a-pdk)), ngspice and Icarus Verilog
([Toolchains](/toolchains/)).

## From Verilog to a chip

[pwm-led-driver](https://github.com/ferromicro/ferroschem-examples/tree/main/pwm-led-driver) starts with a
small block in Verilog. It is tested, made into a layout, placed in a schematic beside a transistor stage, and
simulated together with it. The finished chip passes its layout checks. The other workspaces in
[ferroschem-examples](https://github.com/ferromicro/ferroschem-examples) are analog circuits, designed from the
transistors up.

## Videos

Video walk-throughs are listed here as they are published.
