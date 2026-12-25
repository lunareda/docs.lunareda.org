---
title: Install on macOS
description: Install FerroSchem on a Mac with Apple silicon or an Intel processor, open it the first time, update it and remove it.
---

FerroSchem runs on macOS 11 or newer. There is one download for Macs with Apple silicon and one
for Macs with an Intel processor.

## Download

From the [releases page](https://github.com/ferromicro/ferroschem/releases/latest), take the file
for your Mac:

| Mac | Disk image | Portable archive |
| --- | --- | --- |
| Apple silicon (M-series chips) | `FerroSchem_0.1.0_macos-arm64.dmg` | `FerroSchem_0.1.0_macos-arm64.tar.gz` |
| Intel | `FerroSchem_0.1.0_macos-x64.dmg` | `FerroSchem_0.1.0_macos-x64.tar.gz` |

Not sure which you have? Open the Apple menu > **About This Mac**: the **Chip** line names an
Apple chip, or the **Processor** line names an Intel one.

## Install

1. Open the `.dmg` file.
2. Drag **FerroSchem** into the **Applications** folder.
3. Eject the disk image.

Install it in **Applications**: in-app updates replace the app where it is, and a copy that runs
from the disk image cannot be updated.

The `.tar.gz` archive is a portable copy: unpack it into any folder and run `ferroschem-desktop`
from there.

## Open it the first time

FerroSchem is not signed with a paid developer certificate yet, so the first time you open it
macOS says it cannot check the developer, and offers only to cancel or move it to the bin.

1. Click **Done** (or **Cancel**).
2. Open **System Settings > Privacy & Security** and scroll down to **Security**.
3. Next to the line about FerroSchem, click **Open Anyway**, and confirm with your password.

macOS remembers the choice; later starts open straight away.

From a terminal, you can instead clear the download mark on the app:

```sh
xattr -dr com.apple.quarantine /Applications/FerroSchem.app
```

## Use the command-line tool

`ferroschem-cli` is inside the app. To run it from any terminal, link it into a folder on your
`PATH`:

```sh
mkdir -p ~/.local/bin
ln -sf /Applications/FerroSchem.app/Contents/MacOS/ferroschem-cli ~/.local/bin/ferroschem-cli
ferroschem-cli doctor
```

If `~/.local/bin` is not on your `PATH` yet, add `export PATH="$HOME/.local/bin:$PATH"` to
`~/.zprofile`. The link keeps working when an update replaces the app.

## Simulation and other tools

FerroSchem comes with ngspice 47, inside the app and in the portable archive, and uses it when it
finds no other ngspice. For another version, install it with Homebrew: see
[ngspice](/toolchains/macos/#ngspice). The other tools are in
[Tools on macOS](/toolchains/macos/).

An app opened by double-clicking does not get the `PATH` and variables of your
terminal. FerroSchem asks your login shell for them once at start, so tools installed with
Homebrew and a `PDK_ROOT` set in `~/.zprofile` or `~/.zshrc` are found. **Home > Environment** and
**Preferences > Tools** show what it found.

## Update

FerroSchem checks for a new version once a day and offers it in a notice. Choose **FerroSchem >
Check for Updates** in the menu bar to check now. See [Updates](/install/updates/).

## Where settings are kept

| What | Where |
| --- | --- |
| Preferences | `~/.config/ferroschem/prefs.json` |
| Unsaved work, kept for recovery | `~/.config/ferroschem/recovery/` |
| Undo history kept between sessions | `~/.config/ferroschem/history/` |
| Downloaded library packs and models | `~/.config/ferroschem/pdks/` and `~/.config/ferroschem/downloaded-models/` |
| AI service keys | The macOS keychain |

If `XDG_CONFIG_HOME` is set, FerroSchem uses `$XDG_CONFIG_HOME/ferroschem/` instead.

## Uninstall

1. Quit FerroSchem.
2. Drag **FerroSchem** from **Applications** to the bin.
3. To remove your settings as well, delete `~/.config/ferroschem`. Your schematics stay where you
   saved them.
4. If you linked the command-line tool, remove the link: `rm ~/.local/bin/ferroschem-cli`.
