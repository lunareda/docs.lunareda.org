---
title: Systems we have not tested yet
description: Build FerroSchem from source on an Intel Mac, Windows on Arm, a Raspberry Pi or another arm64 Linux, or use the web app there.
---

FerroSchem has downloads for Macs with Apple silicon, Windows x64 and Linux x64. Testing on these systems is still going on:

- Macs with an Intel processor
- Windows on Arm
- Raspberry Pi and other arm64 Linux, such as Ubuntu on Arm

Each of them gets an official release when its tests are done. Until then there are two ways to use FerroSchem.

## Use the web app

The [web app](/install/web/) needs nothing installed and comes with its own ngspice.

## Build it from source

:::caution[At your own risk]
We have not tested these builds. Something may not work or look right, so keep copies of designs that matter to you.
:::

You need git, a C compiler and the Rust toolchain, version 1.88 or newer.

1. Install the build tools:

   - **Intel Mac:** `xcode-select --install`
   - **Windows on Arm:** the C++ build tools that the installer from [rustup.rs](https://rustup.rs/) offers, and
     [git](https://git-scm.com/)
   - **Raspberry Pi OS, Debian or Ubuntu:**

     ```sh
     sudo apt install build-essential pkg-config git curl libgtk-3-dev libxkbcommon-dev
     ```

2. Install Rust from [rustup.rs](https://rustup.rs/).
3. In a new terminal, build the app and the command-line tool:

   ```sh
   git clone https://github.com/ferromicro/ferroschem
   cd ferroschem
   cargo build --release -p ferroschem-desktop -p ferroschem-cli
   ```

The first build takes a while, above all on a Raspberry Pi. The two programs are then in `target/release/`. Start
`ferroschem-desktop` from there.

On a Raspberry Pi, use a 64-bit system: `uname -m` must print `aarch64`.

## Install ngspice

The downloads bring ngspice with them. A build from source does not, so install it to simulate:

- **Intel Mac:** `brew install ngspice`
- **Windows on Arm:** see [ngspice on Windows](/toolchains/windows/#ngspice)
- **Raspberry Pi OS, Debian or Ubuntu:** `sudo apt install ngspice`

`ferroschem-cli doctor` shows whether FerroSchem finds it. For PDKs, Verilog and the layout tools, the pages for
[macOS](/toolchains/macos/), [Windows](/toolchains/windows/) and [Linux](/toolchains/linux/) are a good start, but their steps were
tested only on the systems that have downloads.

## Get a new version

A build from source tells you when a new version is out, but does not update itself. In the `ferroschem` folder:

```sh
git pull
cargo build --release -p ferroschem-desktop -p ferroschem-cli
```

## Tell us how it went

Did it work, or did something break? Either way, [write to us on GitHub](https://github.com/ferromicro/ferroschem/issues) with your system and its
version. It helps us finish the tests.
