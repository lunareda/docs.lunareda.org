---
title: Install on Raspberry Pi and arm64 Linux
description: Run FerroSchem on a Raspberry Pi with 64-bit Raspberry Pi OS or another arm64 Linux, from a release download, from source or in the browser.
---

FerroSchem runs on 64-bit Arm Linux (`aarch64`, also called arm64), such as a Raspberry Pi 4 or 5
with the 64-bit Raspberry Pi OS. A 32-bit system cannot run it; check with:

```sh
uname -m    # aarch64 means 64-bit Arm
```

## Three ways to run it

1. **A release download**, when the release has `linux-arm64` files.
2. **The web app**, which needs nothing installed: see [Web app](/install/web/).
3. **A build from source**, which works on any arm64 Linux.

## From a release download

When the [releases page](https://github.com/ferro-eda/ferroschem/releases/latest) has them, the
arm64 files are:

- `FerroSchem_0.1.0_linux-arm64.deb`
- `FerroSchem_0.1.0_linux-arm64.AppImage`
- `FerroSchem_0.1.0_linux-arm64.tar.gz`

They install and update the same way as on [x86 Linux](/install/linux/), with `arm64` in place of
`x64` in the file names:

```sh
sudo apt install ./FerroSchem_0.1.0_linux-arm64.deb
```

The arm64 build is made on Ubuntu 22.04, so it runs on 64-bit Raspberry Pi OS 12 (Debian 12)
and newer, and on Ubuntu 22.04 or newer. On an older system it stops at start with a message
about `GLIBC`; build from source instead. To see your system's version:

```sh
ldd --version | head -1    # 2.35 or higher is new enough
```

For the AppImage, install the FUSE 2 library first: `sudo apt install libfuse2` on Raspberry Pi
OS 12 and Ubuntu 22.04, or `sudo apt install libfuse2t64` on Debian 13 and Ubuntu 24.04 or
newer.

## Build from source

The first build takes a while on a Raspberry Pi.

```sh
# Build tools and the libraries the app uses
sudo apt install build-essential pkg-config git curl libgtk-3-dev libxkbcommon-dev

# Rust, from rustup.rs
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
. "$HOME/.cargo/env"

# FerroSchem
git clone https://github.com/ferro-eda/ferroschem
cd ferroschem
cargo build --release -p ferroschem-desktop -p ferroschem-cli
```

The two programs are then in `target/release/`. Link them into a folder on your `PATH`:

```sh
mkdir -p ~/.local/bin
ln -sf "$PWD/target/release/ferroschem-desktop" ~/.local/bin/
ln -sf "$PWD/target/release/ferroschem-cli" ~/.local/bin/
```

A copy built from source hears of new releases but does not update itself; build the new
version the same way.

## Graphics

FerroSchem draws its window with OpenGL. If the window stays black or the app cannot
start its graphics, update the system with `sudo apt full-upgrade` and restart, so it has the
newest graphics drivers.

## Tools

ngspice and the other tools install with apt as on Debian. See [Toolchains](/toolchains/), which
has a Raspberry Pi OS line for each tool.

## Settings and uninstalling

Settings are kept in `~/.config/ferroschem/`, as on [x86 Linux](/install/linux/#where-settings-are-kept).
Uninstall as described there.
