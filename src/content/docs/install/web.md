---
title: Use the web app
description: Run LunarSchem in your browser at schem.lunareda.org, install it as an app on a computer or phone, and work offline.
---

The web app is LunarSchem in your browser, at **[schem.lunareda.org](https://schem.lunareda.org)**.
Nothing to download or install, and it works on computers, tablets and phones.

## What it does

- Draws, edits, checks and netlists schematics, like the desktop app.
- Simulates with a copy of ngspice that runs inside the browser. It downloads the first time you
  simulate and is kept for later.
- Keeps working offline once it has loaded.
- On a phone it switches to a [layout for small screens](/guides/phone/) with touch controls.

Programs installed on your computer, such as Verilog and VHDL simulators, OpenVAF and the layout
tools, cannot run from a web page. To use them from the web app, run the
[Local Bridge](/reference/cli/#sim-bridge) on your computer. The bridge can also be
[used from another device](/reference/cli/#use-the-bridge-from-another-device).

The desktop download also carries the web app. [`lunarschem-cli serve`](/reference/cli/#serve) opens it with a
folder and the tools of your computer, for use from your other devices.

## Where your files go

This is about schem.lunareda.org. With `lunarschem-cli serve`, files are read from and saved to the served folder.

Your designs stay on your device. LunarSchem keeps open tabs, settings and undo history in the
browser's storage for this site and saves them as you work, so a closed tab or a reload loses
nothing.

- **Open** (<kbd>Ctrl</kbd>+<kbd>O</kbd>) reads a file from your device.
- **Save** writes back to the file you opened, in browsers that let a page write files.
- In other browsers, **Save** keeps the design in the browser, with all its subcircuit sheets, and says
  "Saved in this browser". You find it under **Recent** on the Home page. Nothing is downloaded.
- **File > Download a Copy** gives you a file: the design, or a zip when it has sheets of its own.
- **Open Workspace** reads a whole folder, with its workspace settings. That copy is read-only.

Layouts, Verilog and VHDL sources download when you save them in such a browser.

The browser can delete what it keeps for `schem.lunareda.org`. Some do so when you haven't opened the site for a
while, and clearing the browser's data removes it too. Use **Download a Copy** for anything you need to keep.

AI service keys you enter in the web app are kept in memory only and are gone when you close the
page.

## Install it as an app

Installed, the web app opens in its own window, has its own icon, and starts offline.

- **On a computer:** open [schem.lunareda.org](https://schem.lunareda.org) and use your browser's
  **Install** option. It sits in the address bar or the browser's menu.
- **On a phone or tablet:** open the site, open the browser's share or main menu, and choose
  **Add to Home Screen** or **Install app**.

To remove it, uninstall it the way you remove other apps on that device, or from your browser's
list of installed apps.

## Updates

The web app updates itself. When a new version is published, the next time you load the page it
fetches the new files; reload once more, or close every LunarSchem window and open it again, to
start the new version. Your files and settings stay.

## Library packs

**Home > Libraries** can download the SkyWater 130 nm analog core pack into the browser's storage,
so its transistors and models work in the web app, offline too. See
[Set up a PDK](/guides/pdks/#the-skywater-130-nm-core-pack).
