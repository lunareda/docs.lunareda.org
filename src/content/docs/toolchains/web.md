---
title: Tools for the web app
description: Use the simulators, compilers, layout tools and PDKs on your computer from the LunarSchem web app, through the Local Bridge.
---

The web app has its own ngspice, so it simulates with nothing installed. A web page cannot start other
programs on your computer. For those, run the **Local Bridge**, a small program that comes with LunarSchem.

To have your files on the computer too, and work from any device, use
[`lunarschem-cli serve`](/reference/cli/#serve) instead: it needs no bridge and no setting.

## What you need

| To do this in the web app | You need |
| --- | --- |
| Draw, check and simulate | Nothing |
| Use the SkyWater 130 nm core pack | Nothing: [download it](/guides/pdks/#the-skywater-130-nm-core-pack) in **Home > Libraries** |
| Run Verilog or VHDL, compile Verilog-A, check a layout | The Local Bridge, and the tools |

## Before you start

1. [Install LunarSchem](/install/) on the computer. The command-line tool, `lunarschem-cli`, comes with it.
2. Install the tools you want, from the page for your system: [macOS](/toolchains/macos/),
   [Windows](/toolchains/windows/) or [Linux](/toolchains/linux/).

## Start the bridge

In a terminal, run this and leave the window open:

```sh
lunarschem-cli sim-bridge
```

It prints a token. Copy it.

## Connect the web app

1. Open [schem.lunareda.org](https://schem.lunareda.org).
2. In **Preferences > Simulation**, choose **Local Bridge (sim-bridge)**.
3. Paste the token.

## Check it

Click **Test Health**. It shows which ngspice the bridge uses, or tells you when the token is wrong. Then run a
schematic with <kbd>F5</kbd>.

To stop the bridge, close its window. [Command line](/reference/cli/#sim-bridge) lists every option, and shows
how to [use the bridge from another device](/reference/cli/#use-the-bridge-from-another-device).
