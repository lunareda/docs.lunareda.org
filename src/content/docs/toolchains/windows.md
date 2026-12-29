---
title: Tools on Windows
description: Install ngspice, a PDK, Verilog and VHDL simulators, Yosys, LibreLane, OpenVAF, Magic, Netgen, KLayout and Python for LunarSchem on Windows.
---

LunarSchem draws, checks and simulates on its own. Install the tools below only for the work you do.
Each section stands on its own, except where it says so.

This page is for 64-bit Windows 11. Where a project publishes a Windows program, we use it. Where it
does not, you build the tool from the project's own source.

## What you need

| To do this | Install |
| --- | --- |
| Draw, check and simulate | Nothing: ngspice comes with LunarSchem |
| Design for a real chip process | [A PDK](#a-pdk) |
| Run Verilog or VHDL | [Icarus Verilog, Verilator or GHDL](#verilog-and-vhdl) |
| Draw a schematic from Verilog | [Yosys](#yosys) |
| Make a layout from Verilog | [LibreLane](#librelane), in Windows Subsystem for Linux |
| Use Verilog-A or C models | [OpenVAF or a C compiler](#verilog-a-and-c-models) |
| Check a layout | [KLayout, or Magic and Netgen](#layout-tools) |
| Run Python scripts | [Python 3](#python-and-tcl) |

## Before you start

- The commands are for **PowerShell**, unless a step names another window. Right-click the Start button
  and choose **Terminal** to open it.
- We put tools in `C:\Tools`. Any folder without spaces in its name will do.
- LunarSchem finds the tools in the folders that this page uses by itself: click **Detect again** in
  **Preferences > Tools** after you install one. For another folder, set the tool's path there and press
  <kbd>Enter</kbd>. For the command line, set [the tool's variable](/toolchains/finding-tools/) instead.

### The compilers

Verilog, VHDL blocks, Verilog-A and C models need the compilers of [MSYS2](https://www.msys2.org/).

1. Install it:

   ```powershell
   winget install MSYS2.MSYS2
   ```

2. Open **MSYS2 UCRT64** from the Start menu. It has to be the one called UCRT64.
3. Update it. Repeat this until nothing is left to update; the window may close in between:

   ```sh
   pacman -Syu
   ```

4. Install the build tools:

   ```sh
   pacman -S --needed git make autoconf automake bison flex gperf help2man perl python \
     mingw-w64-ucrt-x86_64-gcc mingw-w64-ucrt-x86_64-clang mingw-w64-ucrt-x86_64-readline \
     mingw-w64-ucrt-x86_64-bzip2 mingw-w64-ucrt-x86_64-zlib
   ```

## ngspice

LunarSchem comes with ngspice 47 and uses it when it finds no other. To use your own copy:

1. Download `ngspice-47_64.7z` from the [ngspice download page](https://ngspice.sourceforge.io/download.html).
2. In the folder with the download, unpack it:

   ```powershell
   tar -xf ngspice-47_64.7z -C C:\
   ```

3. Set **ngspice** to `C:\Spice64\bin\ngspice_con.exe`.

## A PDK

[ciel](https://github.com/fossi-foundation/ciel) downloads ready-built PDKs.

1. Install Python, open a new window, then install ciel:

   ```powershell
   winget install Python.Python.3.13
   ```

   ```powershell
   py -m pip install --user --upgrade ciel
   ```

2. List the versions, then download one by the name the list shows:

   ```powershell
   $env:PYTHONUTF8 = "1"
   py -m ciel ls-remote --pdk-family sky130
   py -m ciel enable --pdk-family sky130 <version>
   ```

3. **The last command ends with an error, but the download is complete.** ciel tries to make a symbolic
   link, which Windows does not allow for an ordinary account. If the error says `WinError 32`, run it
   once more. When it says `WinError 1314`, make the link yourself, with the same version:

   ```powershell
   $pdks = "$env:USERPROFILE\.ciel"
   New-Item -ItemType Junction -Path "$pdks\sky130A" -Target "$pdks\ciel\sky130\versions\<version>\sky130A"
   ```

For the other PDKs, change the family and the folder to link:

| `--pdk-family` | Folder to link |
| --- | --- |
| `sky130` | `sky130A` |
| `gf180mcu` | `gf180mcuD` |
| `ihp-sg13` | `ihp-sg13g2` |

LunarSchem finds the PDKs in `C:\Users\<you>\.ciel` by itself. [Set up a PDK](/guides/pdks/) shows how to
use one.

**SKY130 takes long to load**, about a minute and a half on our computer, and LunarSchem stops a run after
5 minutes. If a run needs longer, set **Timeout (ms)** in **Simulate > Setup & Log** and click **Apply**; the
most is `3600000`, an hour. On the command line, add `--timeout` with the seconds.

## Verilog and VHDL

| Simulator | How to get it |
| --- | --- |
| Icarus Verilog, the default for Verilog | [Build it](#build-icarus-verilog) |
| Verilator, for large designs and long runs | [Build it](#build-verilator) |
| GHDL, for VHDL | [Install the project's package](#install-ghdl) |

All three need [the compilers](#the-compilers). Run the commands in the **MSYS2 UCRT64** window.

### Build Icarus Verilog

```sh
git clone --depth 1 --branch v13_0 https://github.com/steveicarus/iverilog
cd iverilog
sh autoconf.sh
./configure --prefix=/c/Tools/iverilog --enable-libvvp
make
make install
```

Copy the compiler's own libraries beside the programs, so that Windows does not pick up another program's
copy:

```sh
cd /ucrt64/bin
for d in /c/Tools/iverilog/bin /c/Tools/iverilog/lib/ivl; do
  cp libstdc++-6.dll libgcc_s_seh-1.dll libwinpthread-1.dll libbz2-1.dll libz-1.dll \
     libreadline8.dll libtermcap-0.dll "$d"
done
```

Set **Icarus Verilog compiler** to `C:\Tools\iverilog\bin\iverilog.exe` and **Icarus Verilog runtime
(vvp)** to `C:\Tools\iverilog\bin\vvp.exe`.

### Build Verilator

```sh
git clone --depth 1 --branch v5.054 https://github.com/verilator/verilator
cd verilator
autoconf
./configure --prefix=/c/Tools/verilator
make
make install
```

Set **Verilator** to `C:\Tools\verilator\bin\verilator_bin.exe`.

### Install GHDL

From the [GHDL releases page](https://github.com/ghdl/ghdl/releases), download
`mingw-w64-ucrt-x86_64-ghdl-llvm-6.1.0-1-any.pkg.tar.zst`. Then, in the folder with the download:

```sh
pacman -U mingw-w64-ucrt-x86_64-ghdl-llvm-6.1.0-1-any.pkg.tar.zst
```

LunarSchem finds it by itself. The **mcode** build on the same page runs VHDL testbenches, but not a VHDL
block in a schematic.

## More tools for Verilog

### Yosys

It draws a schematic from Verilog. The Yosys project's own download for Windows is the
[OSS CAD Suite](https://github.com/YosysHQ/oss-cad-suite-build).

1. From its [releases page](https://github.com/YosysHQ/oss-cad-suite-build/releases/latest), download the file whose
   name has `windows-x64` in it.
2. Extract it into `C:\Tools`, so that you have the folder `C:\Tools\oss-cad-suite`.
3. Yosys needs the suite's own settings to start. Make a small starter that loads them first:

   ```powershell
   Set-Content C:\Tools\yosys.cmd "@echo off",
     "call C:\Tools\oss-cad-suite\environment.bat",
     "C:\Tools\oss-cad-suite\bin\yosys.exe %*"
   ```

4. Try it. It prints a version:

   ```powershell
   C:\Tools\yosys.cmd -V
   ```

5. Set **Yosys** to `C:\Tools\yosys.cmd`. For the command line, set the variable `YOSYS_BIN` to the same path.

### LibreLane

It makes a layout from Verilog. **LibreLane does not run on Windows itself**, so **Make Layout** does not work in
LunarSchem for Windows. LibreLane does run in Windows Subsystem for Linux (WSL), a Linux system inside Windows. Make the
layout there with LunarSchem's command line, then open it in LunarSchem on Windows.

1. In PowerShell, install WSL with Ubuntu, and restart the computer if Windows asks for it:

   ```powershell
   wsl --install -d Ubuntu
   ```

2. Open **Ubuntu** from the Start menu. In that window, install the Linux versions of:

   - [LunarSchem](/install/linux/#install-the-deb-package), from the `.deb` package
   - [a PDK](/toolchains/linux/#a-pdk)
   - [LibreLane](/toolchains/linux/#librelane), **with Nix**

   Ubuntu sees your Windows files under `/mnt/c`, so a download is in `/mnt/c/Users/<you>/Downloads`.

3. Still in Ubuntu, go to the folder of your digital workspace and make the layout:

   ```sh
   cd /mnt/c/Users/<you>/my-block
   lunarschem-cli hdl layout
   ```

The result is in the workspace, in `layout/<module>/`. Open the `.gds` file there in LunarSchem on Windows.
[Make a layout](/guides/digital/#make-a-layout) explains the settings and the results.

## Verilog-A and C models

Both need [the compilers](#the-compilers).

**Verilog-A** models need OpenVAF. From the
[OpenVAF-Reloaded releases](https://github.com/OpenVAF/OpenVAF-Reloaded/releases), download the file that
ends in `windows-x86_64-ucrt.zip` and unpack it so that the program is `C:\Tools\OpenVAF\openvaf-r.exe`.
Set **OpenVAF** to that file.

**Code models** written in C need nothing more.

### IHP SG13G2 transistors

The IHP PDK comes with its transistor models as Verilog-A source. Compile them once:

```powershell
$env:Path = "C:\msys64\ucrt64\bin;$env:Path"
$env:MSYSTEM = "UCRT64"
$pdk = "$env:USERPROFILE\.ciel\ihp-sg13g2\libs.tech"
New-Item -ItemType Directory -Force "$pdk\ngspice\osdi"
foreach ($m in "psp103\psp103", "psp103\psp103_nqs", "r3_cmc\r3_cmc", "mosvar\mosvar", "cap_cmomi\cap_cmomi", "cap_cmomf\cap_cmomf") {
  $name = Split-Path $m -Leaf
  C:\Tools\OpenVAF\openvaf-r.exe -D__NGSPICE__ -o "$pdk\ngspice\osdi\$name.osdi" "$pdk\verilog-a\$m.va"
}
```

The folder `ngspice\osdi` then holds six `.osdi` files.

## Layout tools

| Tool | How to get it |
| --- | --- |
| KLayout, for DRC and LVS | `winget install KLayout.KLayout` |
| Magic, for DRC and extraction | [Build it](#build-magic-and-netgen) |
| Netgen, for LVS | [Build it](#build-magic-and-netgen) |

LunarSchem finds KLayout by itself. It is the quick way to check a layout; only extraction needs Magic.

### Build Magic and Netgen

They build with [Cygwin](https://www.cygwin.com/).

1. Download `setup-x86_64.exe` from the Cygwin site. In the folder that holds it:

   ```powershell
   .\setup-x86_64.exe --no-admin --root C:\cygwin64 --packages "gcc-core,gcc-g++,make,m4,git,tcsh,python3,tcl,tcl-devel,tcl-tk,tcl-tk-devel,libX11-devel,libcairo-devel,zlib-devel,libreadline-devel,libncurses-devel"
   ```

   Accept the suggestions and pick a mirror near you.

2. Open the **Cygwin64 Terminal** and build both. The `sed` line removes a line that Cygwin's compiler
   refuses:

   ```sh
   git clone --depth 1 https://github.com/RTimothyEdwards/magic
   cd magic
   sed -i '/extern char \*sbrk();/d' utils/runstats.c
   ./configure
   make database/database.h
   make
   make install
   cd ..

   git clone --depth 1 https://github.com/RTimothyEdwards/netgen
   cd netgen
   ./configure
   make
   make install
   ```

3. Cygwin programs write paths in their own way. In the same window, make a small starter that translates
   them:

   ```sh
   cat > /usr/local/bin/lunar-tool <<'EOF'
   #!/bin/bash
   # lunar-tool <program> [arguments]: start a Cygwin program with Windows paths
   tool=$1; shift
   fix() {
     if [[ $1 =~ ^[A-Za-z]:[/\\] ]]; then cygpath -u -- "$1"; else printf '%s\n' "$1"; fi
   }
   for v in PDK_ROOT PDKPATH; do
     [ -n "${!v}" ] && export "$v=$(fix "${!v}")"
   done
   args=()
   for a in "$@"; do args+=("$(fix "$a")"); done
   exec "/usr/local/bin/$tool" "${args[@]}"
   EOF
   chmod +x /usr/local/bin/lunar-tool

   mkdir -p /cygdrive/c/Tools/layout
   for t in magic netgen; do
     printf '@echo off\r\nset CHERE_INVOKING=1\r\nC:\\cygwin64\\bin\\bash.exe -l /usr/local/bin/lunar-tool %s %%*\r\n' $t \
       > /cygdrive/c/Tools/layout/$t.cmd
   done
   ```

4. Set **Magic** to `C:\Tools\layout\magic.cmd` and **Netgen** to `C:\Tools\layout\netgen.cmd`.

## Python and Tcl

If you installed Python for [the PDK](#a-pdk), you have it. Windows also has a placeholder that opens the app
store instead. If **Preferences > Tools > Python** shows a path with `WindowsApps` in it, list the real
programs and set **Python** to one of them:

```powershell
py -0p
```

For the [Python package](/guides/python/), make a virtual environment with `py -m venv`. Tcl is part of
Cygwin, if you installed it for the layout tools; LunarSchem also runs most Tcl scripts without it.

## Check it

```powershell
lunarschem-cli doctor
```

In the app, **Preferences > Tools** shows each tool with its path and version. After you install
something, click **Detect again**. If a tool is missing there, see
[How LunarSchem finds tools](/toolchains/finding-tools/).
