---
title: Install on macOS
description: Install LunarSchem on a Mac with Apple silicon, open it the first time, update it and remove it.
---

LunarSchem runs on macOS 11 or newer, on Macs with Apple silicon (M-series chips). For a Mac with an Intel processor, see
[Systems we have not tested yet](/install/untested/).

## Download

From the [releases page](https://github.com/lunareda/lunarschem/releases/latest), take one
of these:

| Mac | Disk image | Portable archive |
| --- | --- | --- |
| Apple silicon (M-series chips) | `LunarSchem_0.1.1_macos-arm64.dmg` | `LunarSchem_0.1.1_macos-arm64.tar.gz` |

Not sure which Mac you have? Open the Apple menu > **About This Mac**. With Apple silicon, the **Chip** line names an Apple chip.

## Install

1. Open the `.dmg` file.
2. Drag **LunarSchem** into the **Applications** folder.
3. Eject the disk image.

Install it in **Applications**: in-app updates replace the app where it is, and a copy that runs
from the disk image cannot be updated.

The `.tar.gz` archive is a portable copy: unpack it into any folder and run `lunarschem-desktop`
from there.

## Open it the first time

LunarSchem is not signed with a paid developer certificate yet, so the first time you open it
macOS says it cannot check the developer, and offers only to cancel or move it to the bin.

1. Click **Done** (or **Cancel**).
2. Open **System Settings > Privacy & Security** and scroll down to **Security**.
3. Next to the line about LunarSchem, click **Open Anyway**, and confirm with your password.

macOS remembers the choice; later starts open straight away.

From a terminal, you can instead clear the download mark on the app:

```sh
xattr -dr com.apple.quarantine /Applications/LunarSchem.app
```

## Use the command-line tool

`lunarschem-cli` is inside the app. To run it from any terminal, open **Preferences > Tools** and click
**Add lunarschem-cli to the terminal**. macOS may ask for your password. Then open a new terminal.

Or link it into a folder on your `PATH` yourself:

```sh
mkdir -p ~/.local/bin
ln -sf /Applications/LunarSchem.app/Contents/MacOS/lunarschem-cli ~/.local/bin/lunarschem-cli
lunarschem-cli doctor
```

If `~/.local/bin` is not on your `PATH` yet, add `export PATH="$HOME/.local/bin:$PATH"` to
`~/.zprofile`. The link keeps working when an update replaces the app.

## Simulation and other tools

LunarSchem comes with ngspice 47, inside the app and in the portable archive, and uses it when it
finds no other ngspice. For another version, install it with Homebrew: see
[ngspice](/toolchains/macos/#ngspice). The other tools are in
[Tools on macOS](/toolchains/macos/).

An app opened by double-clicking does not get the `PATH` and variables of your
terminal. LunarSchem asks your login shell for them once at start, so tools installed with
Homebrew and a `PDK_ROOT` set in `~/.zprofile` or `~/.zshrc` are found. **Home > Environment** and
**Preferences > Tools** show what it found.

## Update

LunarSchem checks for a new version once a day and offers it in a notice. Choose **LunarSchem >
Check for Updates** in the menu bar to check now. See [Updates](/install/updates/).

## Where settings are kept

| What | Where |
| --- | --- |
| Preferences | `~/.config/lunarschem/prefs.json` |
| Unsaved work, kept for recovery | `~/.config/lunarschem/recovery/` |
| Undo history kept between sessions | `~/.config/lunarschem/history/` |
| Downloaded library packs and models | `~/.config/lunarschem/pdks/` and `~/.config/lunarschem/downloaded-models/` |
| AI service keys | The macOS keychain |

If `XDG_CONFIG_HOME` is set, LunarSchem uses `$XDG_CONFIG_HOME/lunarschem/` instead.

## Uninstall

1. Quit LunarSchem.
2. Drag **LunarSchem** from **Applications** to the bin.
3. To remove your settings as well, delete `~/.config/lunarschem`. Your schematics stay where you
   saved them.
4. If you linked the command-line tool, remove the link: `rm ~/.local/bin/lunarschem-cli`.
