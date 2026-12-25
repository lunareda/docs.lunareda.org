---
title: Set up a PDK
description: Use the open-source SKY130, GF180MCU and IHP SG13G2 PDKs in FerroSchem, or the SkyWater 130 nm core pack it downloads for you.
---

A PDK, or process design kit, holds the symbols, device models and rules of a chip factory's
process. FerroSchem uses the xschem files inside the PDK, so there is nothing to convert.

## PDKs tested with FerroSchem

| PDK | Folder name | Where it comes from |
| --- | --- | --- |
| SKY130 | `sky130A` | [SkyWater SKY130 PDK](https://github.com/google/skywater-pdk) |
| GF180MCU | `gf180mcuD` | [GF180MCU PDK](https://github.com/google/gf180mcu-pdk) |
| IHP SG13G2 | `ihp-sg13g2` | [IHP Open PDK](https://github.com/IHP-GmbH/IHP-Open-PDK) |

The example schematics that come with these three PDKs are part of FerroSchem's netlist tests. Other
PDKs with xschem symbols may work too.

There are two ways to get one:

- **The SkyWater 130 nm core pack**, downloaded from inside FerroSchem. Quick, small, and enough for
  analog schematics and simulation with SKY130.
- **A full PDK**, downloaded with ciel. Needed for GF180MCU and IHP, for SKY130's digital cells, and
  for [layout checks](/guides/layout/). See [Download a PDK](#download-a-pdk).

## The SkyWater 130 nm core pack

The core pack holds SKY130's own `sky130_fd_pr` symbols, its ngspice device models and its
`xschemrc`, about 7 MB, under the Apache-2.0 licence. It leaves out the large standard-cell and
memory libraries.

1. Open **Home > Libraries**.
2. Under **Optional PDK Packs**, click **Install** on **SkyWater 130A Analog Core Pack**.
3. When it is installed, its parts show up in the component picker (<kbd>A</kbd>).

It works in the desktop app and in the web app, where it is kept in the browser's storage and
works offline. **Remove** takes it out again. A full `sky130A` PDK found on your computer comes
before the pack. If your PDK folder holds other PDKs but not SKY130, the pack is used beside them.

## Download a PDK

[ciel](https://github.com/fossi-foundation/ciel) downloads ready-built PDKs, with their xschem files. The
page for your system under [Toolchains](/toolchains/) has the steps.

| PDK family (`--pdk-family`) | Folders it makes | Use in FerroSchem |
| --- | --- | --- |
| `sky130` | `sky130A`, `sky130B` | `sky130A` |
| `gf180mcu` | `gf180mcuA` to `gf180mcuD` | `gf180mcuD` |
| `ihp-sg13` | `ihp-sg13g2` | `ihp-sg13g2` |

ciel puts them in `~/.ciel`, or in the folder named by `PDK_ROOT` if you set it first.
`ciel ls --pdk-family sky130` shows the versions you have, and `ciel enable` switches between them.

The IHP PDK also works straight from [its repository](https://github.com/IHP-GmbH/IHP-Open-PDK): put its
`ihp-sg13g2` folder, or a link to it, in your PDK folder. Its transistors are Verilog-A models and need
OpenVAF.

## Use a full PDK

Set two variables before you start FerroSchem: the folder that holds your PDKs, and the one to use.

```sh
export PDK_ROOT=~/pdks
export PDK=sky130A
```

FerroSchem also finds PDKs in `~/.ciel`, where ciel puts them by default. You can set the folder in
**Preferences > Tools > PDK root folder** instead, or per project in a
[workspace](/guides/workspaces/). **Home > Libraries** lists the PDKs and libraries found.

The PDK's symbols then show up in the component picker, under <kbd>A</kbd>. Check from the command
line with:

```sh
ferroschem-cli lib search nfet_01v8
```

That finds a SKY130 transistor. For GF180MCU search for `nfet_03v3`, and for IHP `sg13_lv_nmos`. If
nothing is found, check the two variables.

:::caution
Change `PDK` when you change PDKs. The IHP and GF180MCU start-up files read it, and stop with an error
when it still names another PDK.
:::

## Netlist a PDK example

The PDK's `xschemrc` file sets the library paths and the models to use:

```sh
X=$PDK_ROOT/sky130A/libs.tech/xschem
ferroschem-cli netlist $X/sky130_tests/test_nmos.sch --rcfile $X/xschemrc --lib $X -o test_nmos.spice
```

## Simulate across corners

Give each corner a name, a temperature and the section of the model file to use:

```sh
ferroschem-cli sim my_testbench.sch --rcfile $X/xschemrc --lib $X --tran 100n 30u \
  --corner tt:27:tt --corner ff:-40:ff --corner ss:125:ss \
  --signal "v(out)" --plot corners.svg
```

FerroSignal draws the corners over each other. Section names differ between PDKs: look in the PDK's model
library for the ones yours has.

If the PDK has an ngspice start-up file, pass it with `--spiceinit <path>`.

:::note
The IHP transistor models are written in Verilog-A. ngspice needs them compiled with
[OpenVAF](/toolchains/) first; the IHP PDK's own instructions show how.
:::

## Large PDK symbols

Some PDK helper symbols, such as SKY130's corner block, are large and have no pins. **View >
Compact Helper Blocks** draws them as small badges. Only the drawing changes; the files and the
netlist keep the real symbol.

Long parameter labels on PDK transistors can be hidden too: **View > Parameter Labels** for the
whole sheet, or one label at a time: right-click it and choose **Hide This Label**. The Inspector
has **Hide Params** for one part. The properties stay in the file.

## Next

- [Work with xschem files](/guides/xschem/)
- [Simulate with ngspice](/guides/simulation/)
- [Draw and check a layout](/guides/layout/)
