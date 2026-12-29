---
title: PDK compatibility
description: What was checked with the SKY130, GF180MCU and IHP SG13G2 PDKs, what works, and what does not.
---

These results were measured on **27 and 28 December 2026** on a Mac with Apple silicon, with the last development
version before LunarSchem 0.0.1 and LunarLayout 0.5.3. LunarSchem 0.1.0 and 0.1.1 come with LunarLayout 0.5.4, whose LVS with
KLayout also compares the names of the pins; the checks have not been run again with it. They were not run on Linux,
Windows or in the web app, so this page says nothing about those.

| PDK | Version |
| --- | --- |
| SKY130 (`sky130A`) | open_pdks `1689ac3` |
| GF180MCU (`gf180mcuD`) | open_pdks `1689ac3` |
| IHP SG13G2 (`ihp-sg13g2`) | commit `63b8b4c` |

Tools: ngspice 47, Magic 8.3.709, Netgen 1.5.334, KLayout 0.30.14.

## Schematics and simulation

| What | SKY130 | GF180MCU | IHP SG13G2 |
| --- | ---: | ---: | ---: |
| Example schematics that netlist | 96 of 96 | 59 of 59 | 108 of 108 |
| Testbenches with the same numbers as xschem with ngspice | 30 of 42 | 50 of 58 | 43 of 56 |
| Testbenches that run, with no numbers to compare | 4 | 8 | 9 |
| Testbenches that run and differ | 1 | 0 | 0 |
| Testbenches that fail here and in xschem | 7 | 0 | 4 |

xschem was installed on that Mac, and LunarSchem used its parts. Without xschem, 3 of the 263 example schematics end with
an error (2 of SKY130, 1 of IHP), because LunarSchem [does not know all of xschem's parts](/guides/xschem/#parts-of-xschems-own-library).

A testbench has no numbers to compare when its results are random or the xschem run fails. The one that differs
is SKY130 `tb_ft_test_2`; the difference is not explained yet.

## Layout checks on the examples

36 of 36 checks on example designs gave the expected result: DRC, LVS, extraction and simulation, with faults put
in on purpose for DRC and LVS to find. The GF180MCU rules for KLayout need Ruby 3, so those ran in a container.

## Does the app report what the tools report?

On a sample of cells from each library, Magic, KLayout and Netgen were also run by themselves, without
LunarSchem, on the same files.

| Check | Same result | Sampled |
| --- | ---: | ---: |
| DRC with Magic | 461 | 466 |
| DRC with KLayout | 463 | 463 |
| LVS | 197 | 199 |
| Extraction, including the number of devices | 448 | 466 |

The 25 that differ:

- **16 bipolar and RF device cells (extraction).** Magic treats the whole cell as one device and writes no
  netlist by itself. LunarSchem writes one that lists the device.
- **2 large SRAM cells (extraction).** LunarSchem extracts the cell as one flat circuit; the direct run keeps its
  hierarchy, and the device counts differ. For the IHP cell, LunarSchem's count of 7,341 NMOS and 5,176 PMOS is
  the count in the PDK's own netlist.
- **5 very small SRAM cells (DRC).** The direct run found the cell empty; LunarSchem checked it.
- **SKY130 `top_hvclamp` (LVS).** It matches when the layout is flattened, which LunarSchem tries and the direct
  run does not.
- **SKY130 SRAM `bank` (LVS).** The script that runs the checks stopped it at its time limit. Run alone, it reports
  a mismatch, as the direct run does.

Where both give the same result, that result can still be wrong: the two use the same tools and PDK files. The
limits found so far are listed [below](#known-limits).

## Every cell of the PDKs

34,852 runs of DRC (Magic and KLayout), extraction and LVS (Magic and Netgen) on the cells the PDKs ship, each
cell on its own. Cells whose drawing is only in the GDSII file were checked from that file.

In each table every cell is counted in one row only, so a column adds up to its total. A count says what a check
reported for a cell. It does not say that the cell or the tool is right.

### DRC with Magic

| Result | SKY130 | GF180MCU | IHP SG13G2 |
| --- | ---: | ---: | ---: |
| No violations | 1,549 | 5,846 | 166 |
| Violations reported | 2,501 | 532 | 343 |
| Not finished: Magic had to change shapes while reading | 4 | 0 | 0 |
| Not checked: the cell is empty | 4 | 8 | 1 |
| No result: time limit reached | 0 | 0 | 11 |
| **Total cells** | **4,058** | **6,386** | **521** |

Magic skipped shapes on layers it does not know in 35 of the SKY130 and 220 of the IHP cells. They are counted
above, but those shapes were not checked.

### DRC with KLayout

| Result | SKY130 | GF180MCU | IHP SG13G2 |
| --- | ---: | ---: | ---: |
| No violations | 3,491 | 7 | 293 |
| Violations reported | 466 | 6,375 | 227 |
| Failed: KLayout stopped with an error | 0 | 0 | 1 |
| Not run: no GDSII drawing of the cell, or the cell is empty | 101 | 4 | 0 |
| **Total cells** | **4,058** | **6,386** | **521** |

### Extraction

| Result | SKY130 | GF180MCU | IHP SG13G2 |
| --- | ---: | ---: | ---: |
| Netlist extracted | 2,844 | 2,635 | 462 |
| Nothing to extract: no devices | 1,206 | 3,742 | 52 |
| Not finished: Magic had to change shapes while reading | 4 | 0 | 0 |
| Not extracted: the cell is empty | 4 | 8 | 1 |
| Failed: Magic wrote no netlist | 0 | 1 | 1 |
| No result: time limit reached | 0 | 0 | 5 |
| **Total cells** | **4,058** | **6,386** | **521** |

### LVS

LVS runs where the PDK ships a netlist for the cell.

| Result | SKY130 | GF180MCU | IHP SG13G2 |
| --- | ---: | ---: | ---: |
| Match | 603 | 561 | 159 |
| Mismatch | 264 | 111 | 270 |
| Nothing to compare: no devices | 31 | 33 | 18 |
| No result: time limit reached | 1 | 0 | 11 |
| **Total cells** | **899** | **705** | **458** |

## Known limits

### Connections that Magic can read wrongly from GDSII

Magic builds its layers one cell at a time. When the shapes of one contact or transistor are in different cells, it
can join or split nets that it should not. Two cases are confirmed:

- IHP `sg13g2_GateDecode`, and the I/O pad cells that contain it: an input is shorted to the supply.
- GF180MCU SRAM `lcol4_512`: six nodes between transistors are joined to ground.

LunarSchem reads a GDSII file a second time and warns when the two readings differ. The warning is on by default
(**Check GDSII connections** on the Extraction and LVS pages, `--no-connection-check` to switch it off). It does
not correct the netlist, and it cannot promise to find every such case. It roughly doubles the time of an
extraction from GDSII.

### Devices read wrongly

In SKY130 I/O cells that contain `sio_pudrvr_reg_pu`, four transistors that the PDK's netlist lists as one native
transistor each are extracted as two transistors in series. Magic alone does the same.

### LVS mismatches

Many cells do not match on their own. Mismatches were recompared to see why, apart from the [IHP SRAM macros](#ihp-sram-macros-known-issue):

- Many differ only in pins, for example a well or a supply rail without a label. Others are cells without taps of
  their own, or nets that only the cell above joins.
- **5 SKY130 I/O cells are affected by how LunarSchem reads GDSII.** Merging cells makes Magic see the shorting
  markers of the drawing as resistors, which the netlist does not list. These are `gpio_ovtv2_buf_localesd`,
  `gpiov2_buf_localesd`, `sio_in_diff_localesd`, `sio_pudrvr_reg_leak` and `top_pwrdetv2`.
- In 27 IHP cells, the netlist lists substrate taps that Magic does not extract.
- **81 cells are not explained.** 53 of them differ in connections or devices, 16 only in sizes and 12 only in
  pins.

### IHP SRAM macros: known issue

**No LVS match is confirmed for any IHP SRAM macro, and the cause is not known yet.** It will be looked into after the
0.1.0 release.

- 30 macros were checked from their GDSII files, for the first time. LVS reports a mismatch on 19. The other 11 ran out
  of time in the test, so they have no result.
- Only the smallest one, `RM_IHPSG13_1P_64x16_c2`, was also compared with Magic and Netgen run directly. The result was
  the same. The others were not compared.
- Magic DRC reports violations in 19 macros, where KLayout DRC reports none in any of the 30. On the smallest, Magic
  run directly gives the same DRC result.

### Violations in single cells

Standard cells such as SKY130 `sky130_fd_sc_hd` have no well taps of their own, so they break the tap-distance
rules that a row with tap cells meets. With KLayout, almost every GF180MCU cell reports the density rules that only
a whole chip can meet; whether those cells have other violations was not looked into.

### Other

- **IHP `sealring_complete` with KLayout:** the rules need a newer Ruby than the KLayout on this Mac has.
- **Time limit:** large memory macros can take more than 1800 seconds in Magic. Raise the limit with `--timeout`.

## Run the checks yourself

The scripts are in `scripts/pdk-checks/` of the LunarSchem source. Its `README.md` says what each one needs.
