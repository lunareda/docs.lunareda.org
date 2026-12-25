---
title: Script with Python and Tcl
description: Drive FerroSchem from Python with the ferroschem package, run Python scripts from the app, and allow the system's Tcl for xschemrc files.
---

The **Script Console** (<kbd>Ctrl</kbd>+<kbd>`</kbd>) runs Lua and Tcl with interpreters built into
FerroSchem; they need nothing installed. Python uses the Python 3 on your computer.

A Python script started from the desktop app runs only when you start it, never when a schematic opens. An AI
agent cannot start one.

## The Python package

The `ferroschem` package drives FerroSchem from your own scripts and turns simulation results into NumPy
arrays. It needs Python 3.9 or newer.

On macOS and Linux:

```sh
git clone https://github.com/ferromicro/ferroschem
python3 -m venv ~/.venvs/ferroschem
. ~/.venvs/ferroschem/bin/activate
pip install "./ferroschem/python[numpy]"
```

On Windows, in PowerShell:

```powershell
git clone https://github.com/ferromicro/ferroschem
py -m venv "$env:USERPROFILE\ferroschem-venv"
& "$env:USERPROFILE\ferroschem-venv\Scripts\python.exe" -m pip install ".\ferroschem\python[numpy]"
```

It finds `ferroschem-cli` on your `PATH`, or in the `FERROSCHEM_CLI` variable. Two ways to start:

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

Every call runs a FerroSchem [command](/reference/commands/), so the package can do anything the app can.

## The system's Tcl

FerroSchem reads `xschemrc` files and `tcleval(...)` expressions with its own Tcl, which cannot touch your
files. For the rare `xschemrc` code it cannot run, a workspace can allow the system's `tclsh`, in
`ferroschem.toml`:

```toml
[scripts]
allow_tcl_fallback = true
```

Like other workspace settings that run programs, this applies only after you trust the workspace.
