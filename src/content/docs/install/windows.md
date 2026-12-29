---
title: Install on Windows
description: Install LunarSchem on Windows x64, open it past the first-run warning, update it and remove it.
---

LunarSchem runs on Windows 10 and 11, on PCs with a 64-bit Intel or AMD processor (x64). For Windows on Arm, see
[Systems we have not tested yet](/install/untested/).

## Download

From the [releases page](https://github.com/lunareda/lunarschem/releases/latest):

| File | What it is |
| --- | --- |
| `LunarSchem_0.1.1_windows-x64.msi` | The installer |
| `LunarSchem_0.1.1_windows-x64.zip` | A portable copy, with no installing |

To see which you have, open **Settings > System > About** and read **System type**.

## Install with the `.msi` installer

1. Open `LunarSchem_0.1.1_windows-x64.msi`.
2. If Windows shows **Windows protected your PC**, click **More info**, then **Run anyway**. This
   appears because the installer is not signed with a paid certificate yet.
3. Follow the installer, and choose **Yes** when Windows asks whether it may make changes. This needs an
   administrator, because LunarSchem goes into `C:\Program Files`. LunarSchem then appears in the Start menu.

Without an administrator the installer stops with *Error 1925*. Use the portable `.zip` then: it needs no
permission.

## Use the portable `.zip`

1. Right-click the `.zip` file, choose **Extract All**, and pick a folder you can write to, such as
   `C:\Tools\LunarSchem`. Updates replace files in that folder, so do not put it under
   `C:\Program Files`.
2. Open `lunarschem-desktop.exe` in that folder.
3. If Windows shows **Windows protected your PC**, click **More info**, then **Run anyway**.

## Use the command-line tool

The installer puts `lunarschem-cli` on your `Path`: open a new terminal and run `lunarschem-cli doctor`.

In the portable copy, `lunarschem-cli.exe` sits next to `lunarschem-desktop.exe`. To run it from any
terminal, add the folder you unpacked to your `Path`:

1. Search the Start menu for **Edit environment variables for your account**.
2. Select **Path**, click **Edit**, then **New**, and paste the folder.
3. Open a new terminal and run `lunarschem-cli doctor`.

## Simulation and other tools

The installer and the portable archive both come with ngspice 47 in an `ngspice` folder beside
the app. LunarSchem uses it when it finds no other ngspice. For another version, install ngspice
yourself: see [ngspice](/toolchains/windows/#ngspice).

For PDKs, Verilog, VHDL, Verilog-A, layout checks and Python, see
[Tools on Windows](/toolchains/windows/).

## Update

LunarSchem checks for a new version once a day and offers it in a notice. Choose **File > Check
for Updates** to check now. With the `.msi`, LunarSchem quits, runs the new installer (Windows asks
for permission) and starts again. A portable copy replaces its own files. See
[Updates](/install/updates/).

## Where settings are kept

| What | Where |
| --- | --- |
| Preferences | `%APPDATA%\lunarschem\prefs.json` |
| Unsaved work, kept for recovery | `%APPDATA%\lunarschem\recovery\` |
| Undo history kept between sessions | `%APPDATA%\lunarschem\history\` |
| Downloaded library packs and models | `%APPDATA%\lunarschem\pdks\` and `%APPDATA%\lunarschem\downloaded-models\` |
| AI service keys | The Windows credential store |

Type `%APPDATA%\lunarschem` in the address bar of a file window to open the folder.

## Uninstall

- **Installer:** open **Settings > Apps > Installed apps**, find **LunarSchem**, and choose
  **Uninstall**.
- **Portable copy:** delete its folder.

To remove your settings as well, delete `%APPDATA%\lunarschem`. Your schematics stay where you
saved them.
