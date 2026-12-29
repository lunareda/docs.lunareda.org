---
title: Install on Linux
description: Install LunarSchem on 64-bit x86 Linux from the .deb package, the AppImage or the tar.gz archive, update it and remove it.
---

This page is for 64-bit x86 Linux (`x86_64`, also called amd64). For a Raspberry Pi or another
arm64 computer, see [Systems we have not tested yet](/install/untested/).

LunarSchem for Linux is built on Ubuntu 22.04, so it runs on that release and newer ones, and on
other distributions of the same age or newer, such as Debian 12 and current Fedora releases.

## Download

From the [releases page](https://github.com/lunareda/lunarschem/releases/latest), take one of:

| File | Best for |
| --- | --- |
| `LunarSchem_0.1.0_linux-x64.deb` | Debian, Ubuntu and distributions based on them |
| `LunarSchem_0.1.0_linux-x64.AppImage` | Any distribution: one file, no installing |
| `LunarSchem_0.1.0_linux-x64.tar.gz` | Any distribution: a portable folder |

## Install the `.deb` package

```sh
sudo apt install ./LunarSchem_0.1.0_linux-x64.deb
```

Keep the `./`: it tells apt to use the file, and apt installs the libraries the app needs with it
(GTK 3, xkbcommon and OpenGL). The two programs go to `/usr/bin`: start **LunarSchem** from your
desktop's app list, or run `lunarschem-desktop`. `lunarschem-cli` is on your `PATH` straight away.

At the end, apt may show a notice like this one:

```text
Notice: Download is performed unsandboxed as root as file '...' couldn't be accessed by user '_apt'.
```

You can ignore it: it is not an error. It only means that the file is in a private folder, such
as your home folder, so apt read it as root.

## Run the AppImage

```sh
chmod +x LunarSchem_0.1.0_linux-x64.AppImage
./LunarSchem_0.1.0_linux-x64.AppImage
```

An AppImage uses FUSE to open itself. Desktop systems come with it; if the AppImage says it cannot
mount itself, install it:

| Distribution | Command |
| --- | --- |
| Debian and Ubuntu | `sudo apt install fuse3` |
| Fedora | `sudo dnf install fuse3` |

Without FUSE you can still run it with `./LunarSchem_0.1.0_linux-x64.AppImage --appimage-extract-and-run`.

## Use the `.tar.gz` archive

```sh
tar -xzf LunarSchem_0.1.0_linux-x64.tar.gz
cd LunarSchem_0.1.0_linux-x64
./lunarschem-desktop
```

Keep the folder somewhere you can write to, such as `~/Apps`: updates replace the files in it.
The archive does not install libraries. If the app does not start, install them:

```sh
# Debian and Ubuntu
sudo apt install libgtk-3-0 libxkbcommon-x11-0 libgl1
# Fedora
sudo dnf install gtk3 libxkbcommon-x11 mesa-libGL
```

The windows for opening and saving files come from your desktop (`xdg-desktop-portal`). GNOME, KDE and other
full desktops have it. When nothing opens after **Open File...**, which can happen with a bare window manager,
install the small program that LunarSchem uses instead:

```sh
# Debian and Ubuntu
sudo apt install zenity
# Fedora
sudo dnf install zenity
```

To run `lunarschem-cli` from anywhere, open **Preferences > Tools** and click **Add lunarschem-cli to the
terminal**, or link it into a folder on your `PATH` yourself:

```sh
mkdir -p ~/.local/bin
ln -sf "$PWD/lunarschem-cli" ~/.local/bin/lunarschem-cli
```

## Simulation and other tools

Every download (`.deb`, AppImage and `.tar.gz`) comes with ngspice 47, and LunarSchem uses it when
it finds no other ngspice. For another version, install ngspice from your distribution: see
[ngspice](/toolchains/linux/#ngspice). The other tools are in [Tools on Linux](/toolchains/linux/).

## Update

LunarSchem checks for a new version once a day and offers it in a notice. Choose **File > Check
for Updates** to check now. How the update lands depends on how you installed:

- **AppImage** and **`.tar.gz`**: LunarSchem replaces its own files and restarts.
- **`.deb`**: apt owns the installed files, so LunarSchem downloads and checks the new package,
  then opens it in your system's software installer. It also shows the command to install it
  yourself, `sudo apt install ./<file>.deb`.

See [Updates](/install/updates/).

## Where settings are kept

| What | Where |
| --- | --- |
| Preferences | `~/.config/lunarschem/prefs.json` |
| Unsaved work, kept for recovery | `~/.config/lunarschem/recovery/` |
| Undo history kept between sessions | `~/.config/lunarschem/history/` |
| Downloaded library packs and models | `~/.config/lunarschem/pdks/` and `~/.config/lunarschem/downloaded-models/` |
| AI service keys | The system keyring |

If `XDG_CONFIG_HOME` is set, LunarSchem uses `$XDG_CONFIG_HOME/lunarschem/` instead.

## Uninstall

- **`.deb`:** remove the package that owns the app:

  ```sh
  sudo apt remove "$(dpkg -S /usr/bin/lunarschem-desktop | cut -d: -f1)"
  ```

- **AppImage:** delete the file.
- **`.tar.gz`:** delete the folder, and the `~/.local/bin/lunarschem-cli` link if you made one.

To remove your settings as well, delete `~/.config/lunarschem`. Your schematics stay where you
saved them.
