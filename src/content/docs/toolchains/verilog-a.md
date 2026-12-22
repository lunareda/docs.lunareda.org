---
title: Verilog-A and code models
description: Install OpenVAF for Verilog-A models and a C compiler for ngspice code models.
---

Two kinds of compiled model need a compiler on the desktop:

- **Verilog-A models** (`.va` files) are compiled by [OpenVAF](https://openvaf.github.io/) into an
  `.osdi` library that ngspice loads. The IHP SG13G2 transistors are Verilog-A models.
- **Code models** are ngspice device models written in C. FerroSchem compiles them with a C
  compiler.

FerroSchem caches what it compiles, so a model is compiled again only when its source changes.
[Simulate with ngspice](/guides/simulation/#behavioural-and-compiled-models) shows how to use both.

## OpenVAF

The OpenVAF project publishes ready-made programs for 64-bit x86 Linux and Windows on its
[download page](https://openvaf.github.io/download). There is no ready-made program for macOS or
for Arm computers; build it from source there. The maintained fork,
[OpenVAF-Reloaded](https://github.com/OpenVAF/OpenVAF-Reloaded), documents the build; it needs
Rust and LLVM.

FerroSchem looks for a program called `openvaf`. A build of OpenVAF-Reloaded may be called
`openvaf-r`; then point FerroSchem at it in **Preferences > Tools**, or with `OPENVAF_BIN`.

**Linux (x86):**

```sh
tar -xzf openvaf_*_linux_amd64.tar.gz
mkdir -p ~/.local/bin
mv openvaf ~/.local/bin/
openvaf --version
```

**Windows (x64):** unpack the `.zip`, move `openvaf.exe` to a folder such as `C:\Tools\OpenVAF`,
and add that folder to your `Path` (search the Start menu for **Edit environment variables for
your account**). Or set the path to `openvaf.exe` in **Preferences > Tools**.

**macOS and arm64 Linux, including Raspberry Pi OS:** build OpenVAF-Reloaded from source following
its README, then copy the program it builds to `~/.local/bin`. We have not yet verified this on
every platform.

The OSDI libraries OpenVAF writes must suit your ngspice: use a current OpenVAF with a current
ngspice. If ngspice refuses an `.osdi` file, the two versions do not match.

## Use a Verilog-A model

Compile the file with the `sim.veriloga.compile` command, from the command line:

```sh
ferroschem-cli exec --new --cmd sim.veriloga.compile '{"path":"diode.va"}' --json
```

The answer holds the symbol as text in `generated_fsym`. Save that text as a `.fsym` file in your
project, such as `diode.fsym`, and place it like any other symbol; the model's parameters are its
properties. Files that the model includes are found beside it.

The symbol names the compiled library, which stays on the computer that compiled it. After you
change the `.va` file, or on another computer, compile it again and use the new symbol.

## A C compiler for code models

FerroSchem looks for a program called `cc`, or the one named in the `CC` variable.

| System | Install |
| --- | --- |
| macOS | `xcode-select --install`, the command-line developer tools |
| Ubuntu, Debian, Raspberry Pi OS | `sudo apt install build-essential` |
| Fedora | `sudo dnf install gcc` |
| Windows | [MSYS2](https://www.msys2.org/), then `pacman -S mingw-w64-ucrt-x86_64-gcc`; set **Preferences > Tools > C compiler** to `C:\msys64\ucrt64\bin\gcc.exe` (not yet verified with FerroSchem) |

## Check it

```sh
ferroschem-cli doctor
```

The `openvaf` and `cc` lines show the program found and its version. In the app, see
**Preferences > Tools** or **Home > Environment**, under **Simulation & Compilers**.
