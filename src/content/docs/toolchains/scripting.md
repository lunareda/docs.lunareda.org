---
title: Python and Tcl
description: Install Python 3 for FerroSchem's Python package and scripts, and Tcl for the optional xschemrc fallback.
---

The **Script Console** (<kbd>Ctrl</kbd>+<kbd>`</kbd>) runs Lua and Tcl with interpreters built into
FerroSchem; they need nothing installed. Python 3 and a system Tcl are optional extras.

## Python 3

FerroSchem uses Python 3 for two things:

- **Python scripts** from the desktop app. They run only when you start one, never when a schematic
  opens, and an AI agent cannot start them.
- **The Python package**, `ferroschem`, which drives FerroSchem from your own scripts and turns
  simulation results into NumPy arrays.

FerroSchem looks for a program called `python3`.

| System | Install |
| --- | --- |
| macOS | Comes with the command-line developer tools (`xcode-select --install`), or `brew install python` |
| Ubuntu, Debian, Raspberry Pi OS | Already installed; `sudo apt install python3 python3-venv` makes sure |
| Fedora | Already installed; `sudo dnf install python3` makes sure |
| Windows | `winget install Python.Python.3.13`, or the installer from [python.org](https://www.python.org/downloads/) |

On Windows the program is called `python.exe`, not `python3`. Set its path in
**Preferences > Tools > Python**, or in the `FERROSCHEM_PYTHON_BIN` variable (not yet verified with
FerroSchem). `py -0p` lists where Python is installed.

### The Python package

The package is in the `python` folder of the FerroSchem source. Install it into a virtual
environment:

```sh
git clone https://github.com/ferro-eda/ferroschem
python3 -m venv ~/.venvs/ferroschem
. ~/.venvs/ferroschem/bin/activate
pip install "./ferroschem/python[numpy]"
```

It needs Python 3.9 or newer, and finds `ferroschem-cli` on your `PATH` (or in the
`FERROSCHEM_CLI` variable). Two ways to start:

```python
import ferroschem

# A session of its own, with no window
with ferroschem.headless() as s:
    s.load_file("inverter.fsch")
    print(s.nets())

# The schematic open in the desktop app
s = ferroschem.connect()
s.place("devices/res.sym", (0, 0))
```

Every call runs a FerroSchem [command](/reference/commands/), so the package can do anything the
app can.

## Tcl

FerroSchem reads `xschemrc` files and `tcleval(...)` expressions with its own Tcl interpreter,
which needs nothing installed and cannot touch your files. For the rare `xschemrc` code it cannot
run, a workspace can allow the system's `tclsh` instead, in `ferroschem.toml`:

```toml
[scripts]
allow_tcl_fallback = true
```

Like other workspace settings that run programs, this applies only after you trust the workspace.

| System | Install `tclsh` |
| --- | --- |
| macOS | Comes with macOS; or `brew install tcl-tk` |
| Ubuntu, Debian, Raspberry Pi OS | `sudo apt install tcl` |
| Fedora | `sudo dnf install tcl` |
| Windows | MSYS2: `pacman -S mingw-w64-ucrt-x86_64-tcl` (not yet verified with FerroSchem) |

## Check it

```sh
ferroschem-cli doctor
```

The `python` and `tclsh` lines show what was found. In the app, see **Home > Environment**, under
**Scripting & Automation**.
