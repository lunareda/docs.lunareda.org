---
title: Tutorials and examples
description: Walk-throughs and example designs for learning LunarSchem, from a first inverter to a SKY130 buck converter.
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
[examples](https://github.com/lunareda/docs.lunareda.org/tree/main/examples) of the docs on GitHub.

## Examples in the app

**Home > Examples** has ready-made designs to open, study and change. Filter them by level,
**Basic**, **Intermediate** or **Advanced**, and by kind: **Analog**, **IC**, **Digital**,
**Mixed-Signal** and **Symbol**. The examples are checked with the electrical rules check and
ngspice in LunarSchem's own tests, so the circuits among them are ready to simulate with
<kbd>F5</kbd>.

## A full design: a SKY130 buck converter

[buck-converter](https://github.com/lunareda/lunarschem-examples/tree/main/buck-converter) turns 5 V into 1.8 V in the
SkyWater SKY130 process. It is designed from the transistors up, with its switches, drivers, error amplifier and
comparator, and the feedback loop is closed. Its pages explain each part and list the results at seven corners.

It needs the full `sky130A` PDK ([PDKs with ciel](/guides/pdks/#download-a-pdk)) and ngspice
([Toolchains](/toolchains/)).

## From Verilog to a chip

[pwm-led-driver](https://github.com/lunareda/lunarschem-examples/tree/main/pwm-led-driver) starts with a
small block in Verilog. It is tested, made into a layout, placed in a schematic beside a transistor stage, and
simulated together with it. The finished chip passes its layout checks.
[lunarschem-examples](https://github.com/lunareda/lunarschem-examples) has more analog, digital and mixed-signal
designs, each with its own explanation.

## Videos

Video walk-throughs are listed here as they are published.
