---
title: Install on Linux
description: Install FerroSchem on 64-bit x86 Linux from the .deb package, the AppImage or the tar.gz archive, update it and remove it.
---

This page is for 64-bit x86 Linux (`x86_64`, also called amd64). For a Raspberry Pi or another
arm64 computer, see [Raspberry Pi and arm64 Linux](/install/raspberry-pi/).

FerroSchem for Linux is built on Ubuntu 22.04, so it runs on that release and newer ones, and on
other distributions of the same age or newer, such as Debian 12 and current Fedora releases.

## Download

From the [releases page](https://github.com/ferro-eda/ferroschem/releases/latest), take one of:

| File | Best for |
| --- | --- |
| `FerroSchem_0.1.0_linux-x64.deb` | Debian, Ubuntu and distributions based on them |
| `FerroSchem_0.1.0_linux-x64.AppImage` | Any distribution: one file, no installing |
| `FerroSchem_0.1.0_linux-x64.tar.gz` | Any distribution: a portable folder |

## Install the `.deb` package

```sh
sudo apt install ./FerroSchem_0.1.0_linux-x64.deb
```

Keep the `./`: it tells apt to use the file, and apt installs the libraries the app needs with it
(GTK 3, xkbcommon and OpenGL). The two programs go to `/usr/bin`: start **FerroSchem** from your
desktop's app list, or run `ferroschem-desktop`. `ferroschem-cli` is on your `PATH` straight away.

## Run the AppImage

```sh
chmod +x FerroSchem_0.1.0_linux-x64.AppImage
./FerroSchem_0.1.0_linux-x64.AppImage
```

An AppImage needs version 2 of the FUSE library. Most desktops have it; if the AppImage says it
cannot mount itself, install it:

| Distribution | Command |
| --- | --- |
| Ubuntu 24.04 and newer | `sudo apt install libfuse2t64` |
| Ubuntu 22.04, Debian 12 | `sudo apt install libfuse2` |
| Fedora | `sudo dnf install fuse-libs` |

Without FUSE you can still run it with `./FerroSchem_0.1.0_linux-x64.AppImage --appimage-extract-and-run`.

## Use the `.tar.gz` archive

```sh
tar -xzf FerroSchem_0.1.0_linux-x64.tar.gz
cd FerroSchem_0.1.0_linux-x64
./ferroschem-desktop
```

Keep the folder somewhere you can write to, such as `~/Apps`: updates replace the files in it.
The archive does not install libraries. If the app does not start, install them:

```sh
# Debian and Ubuntu
sudo apt install libgtk-3-0 libxkbcommon-x11-0 libgl1
# Fedora
sudo dnf install gtk3 libxkbcommon-x11 mesa-libGL
```

To run `ferroschem-cli` from anywhere, link it into a folder on your `PATH`:

```sh
mkdir -p ~/.local/bin
ln -sf "$PWD/ferroschem-cli" ~/.local/bin/ferroschem-cli
```

## Simulation and other tools

Every download (`.deb`, AppImage and `.tar.gz`) comes with ngspice 47, and FerroSchem uses it when
it finds no other ngspice. For another version, install ngspice from your distribution: see
[ngspice](/toolchains/linux/#ngspice). The other tools are in [Tools on Linux](/toolchains/linux/).

## Update

FerroSchem checks for a new version once a day and offers it in a notice. Choose **File > Check
for Updates** to check now. How the update lands depends on how you installed:

- **AppImage** and **`.tar.gz`**: FerroSchem replaces its own files and restarts.
- **`.deb`**: apt owns the installed files, so FerroSchem downloads and checks the new package,
  then opens it in your system's software installer. It also shows the command to install it
  yourself, `sudo apt install ./<file>.deb`.

See [Updates](/install/updates/).

## Where settings are kept

| What | Where |
| --- | --- |
| Preferences | `~/.config/ferroschem/prefs.json` |
| Unsaved work, kept for recovery | `~/.config/ferroschem/recovery/` |
| Undo history kept between sessions | `~/.config/ferroschem/history/` |
| Downloaded library packs and models | `~/.config/ferroschem/pdks/` and `~/.config/ferroschem/downloaded-models/` |
| AI service keys | The system keyring |

If `XDG_CONFIG_HOME` is set, FerroSchem uses `$XDG_CONFIG_HOME/ferroschem/` instead.

## Uninstall

- **`.deb`:** remove the package that owns the app:

  ```sh
  sudo apt remove "$(dpkg -S /usr/bin/ferroschem-desktop | cut -d: -f1)"
  ```

- **AppImage:** delete the file.
- **`.tar.gz`:** delete the folder, and the `~/.local/bin/ferroschem-cli` link if you made one.

To remove your settings as well, delete `~/.config/ferroschem`. Your schematics stay where you
saved them.
