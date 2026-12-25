---
title: Install on Windows
description: Install FerroSchem on Windows x64 or Arm, open it past the first-run warning, update it and remove it.
---

FerroSchem runs on 64-bit Windows 10 and 11.

## Download

From the [releases page](https://github.com/ferromicro/ferroschem/releases/latest):

| Windows | Installer | Portable archive |
| --- | --- | --- |
| x64 (most Windows PCs) | `FerroSchem_0.1.0_windows-x64.msi` | `FerroSchem_0.1.0_windows-x64.zip` |
| Arm | none | `FerroSchem_0.1.0_windows-arm64.zip` |

To see which you have, open **Settings > System > About** and read **System type**.

Windows on Arm has a portable archive only, because the installer tool cannot build an Arm
installer yet. When a release has no Arm archive, the x64 download is the one to try: Windows on
Arm runs x64 programs through its built-in emulation. We have not checked every Arm machine yet.

## Install with the `.msi` installer

1. Open `FerroSchem_0.1.0_windows-x64.msi`.
2. If Windows shows **Windows protected your PC**, click **More info**, then **Run anyway**. This
   appears because the installer is not signed with a paid certificate yet.
3. Follow the installer. FerroSchem appears in the Start menu.

## Use the portable `.zip`

1. Right-click the `.zip` file, choose **Extract All**, and pick a folder you can write to, such as
   `C:\Tools\FerroSchem`. Updates replace files in that folder, so do not put it under
   `C:\Program Files`.
2. Open `ferroschem-desktop.exe` in that folder.
3. If Windows shows **Windows protected your PC**, click **More info**, then **Run anyway**.

## Use the command-line tool

`ferroschem-cli.exe` sits next to `ferroschem-desktop.exe`, in the folder you unpacked or the
folder the installer used. To run it from any terminal, add that folder to your `Path`:

1. Search the Start menu for **Edit environment variables for your account**.
2. Select **Path**, click **Edit**, then **New**, and paste the folder.
3. Open a new terminal and run `ferroschem-cli doctor`.

## Simulation and other tools

The installer and the portable archive both come with ngspice 47 in an `ngspice` folder beside
the app. FerroSchem uses it when it finds no other ngspice. For another version, install ngspice
yourself: see [ngspice](/toolchains/windows/#ngspice).

For PDKs, Verilog, VHDL, Verilog-A, layout checks and Python, see
[Tools on Windows](/toolchains/windows/).

## Update

FerroSchem checks for a new version once a day and offers it in a notice. Choose **File > Check
for Updates** to check now. With the `.msi`, FerroSchem quits, runs the new installer (Windows asks
for permission) and starts again. A portable copy replaces its own files. See
[Updates](/install/updates/).

## Where settings are kept

| What | Where |
| --- | --- |
| Preferences | `%APPDATA%\ferroschem\prefs.json` |
| Unsaved work, kept for recovery | `%APPDATA%\ferroschem\recovery\` |
| Undo history kept between sessions | `%APPDATA%\ferroschem\history\` |
| Downloaded library packs and models | `%APPDATA%\ferroschem\pdks\` and `%APPDATA%\ferroschem\downloaded-models\` |
| AI service keys | The Windows credential store |

Type `%APPDATA%\ferroschem` in the address bar of a file window to open the folder.

## Uninstall

- **Installer:** open **Settings > Apps > Installed apps**, find **FerroSchem**, and choose
  **Uninstall**.
- **Portable copy:** delete its folder.

To remove your settings as well, delete `%APPDATA%\ferroschem`. Your schematics stay where you
saved them.
