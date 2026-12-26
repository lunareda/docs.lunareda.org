---
title: PDK compatibility
description: What was checked with the SKY130, GF180MCU and IHP SG13G2 PDKs, what works, and what does not.
---

These are measured results for LunarSchem 0.1.0 with LunarLayout 0.5.0, run on **26 December 2026** on a Mac with
Apple silicon. The checks were not run on Linux, Windows or in the web app, so this page says nothing about them.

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

A testbench has no numbers to compare when its results are random or the xschem run fails. The one that differs
is SKY130 `tb_ft_test_2`; the difference is not explained yet.

## Layout checks on the examples

31 of 32 checks on example designs gave the expected result: DRC, LVS, extraction and simulation, with faults put
in on purpose for DRC and LVS to find.

The one that did not is **GF180MCU DRC with the PDK's KLayout rules**. Those rules need KLayout with Ruby 3, and
the KLayout tested has Ruby 2.6. LunarSchem reports the run as not finished. Use Magic for DRC, or a KLayout build
with Ruby 3, which was not tested.

## Every cell of the PDKs

23,992 runs of DRC (with Magic), extraction and LVS (Magic and Netgen) on the cells the PDKs ship, each cell on
its own, with 13 checks side by side. Single devices have no netlist, so LVS leaves them out. A check that reached 600 seconds was run again with
1800 seconds.

A count below says what a check reported for a cell. It does not say that the cell or the tool is right.

### DRC

| PDK | Cells | Clean | Violations | Only in GDS | Empty | Time limit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| SKY130 | 4,058 | 369 | 622 | 3,065 | 2 | 0 |
| GF180MCU | 6,386 | 2,791 | 294 | 3,298 | 3 | 0 |
| IHP SG13G2 | 521 | 160 | 337 | 0 | 13 | 11 |

### Extraction

| PDK | Cells | Netlist written | No devices | Only in GDS | Empty | No netlist | Time limit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| SKY130 | 4,058 | 743 | 248 | 3,065 | 2 | 0 | 0 |
| GF180MCU | 6,386 | 1,598 | 1,487 | 3,298 | 3 | 0 | 0 |
| IHP SG13G2 | 521 | 463 | 42 | 0 | 13 | 1 | 2 |

### LVS

| PDK | Cells | Match | Mismatch | No devices | Only in GDS | Other error | Time limit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| SKY130 | 899 | 495 | 33 | 19 | 350 | 0 | 2 |
| GF180MCU | 705 | 555 | 107 | 21 | 19 | 3 | 0 |
| IHP SG13G2 | 458 | 159 | 282 | 10 | 0 | 0 | 7 |

## What the results mean

**Only in GDS.** The PDK's Magic file holds no shapes for some cells; they are only in its GDSII file. Magic cannot
check them, and LunarSchem says so instead of reporting a clean cell. Run the check on the GDSII file instead.

**Violations in single cells.** Standard cells such as SKY130 `sky130_fd_sc_hd` have no well taps of their own:
in a sample of 25, all 25 broke the tap-distance rules, which a row with tap cells meets. The IHP `ez130_8t`
cells sampled broke the same kind of rule. Other violations were not looked into, including an N-well tap rule in
IHP `sg13g2_stdcell_hv` and minimum-area rules in the GF180MCU memory blocks.

**LVS mismatches.** Many cells do not match on their own:

- In more than half of the mismatches, devices and nets are as many on both sides and only the pins differ.
  Most are in IHP `ez130_8t`, where the wells have no label. A supply rail without a label reads the same way.
- In the GF180MCU memory blocks, the layout often has more nets than the schematic. In the one decoder cell
  traced, `vdd` and `vss` were each in two pieces that only the cell above joins.
- The rest were not looked into one by one.

**No devices.** Filler, tap and similar cells hold no transistor to extract or compare.

**Time limit.** Large memory macros can take more than 1800 seconds in Magic, so there is no result for them.
Raise the limit with `--timeout`.

## Run the checks yourself

The scripts are in `scripts/pdk-checks/` of the LunarSchem source. Its `README.md` says what each one needs.
