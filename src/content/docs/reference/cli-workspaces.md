---
title: Command line for workspaces
description: The lunarschem-cli commands that make, check, test and look after a workspace, with every option and an example for each.
---

These commands of [`lunarschem-cli`](/reference/cli/) make a [workspace](/guides/workspaces/), check it and run its
testbenches. The options and exit codes [that every command shares](/reference/cli/#options-for-every-command) work
here too.

| Command | What it does |
| --- | --- |
| [new](#new), [init](#init) | Make a workspace |
| [check](#check), [doctor](#doctor), [tools](#tools) | Look for problems in the workspace and on this computer |
| [config](#config), [pdk use](#pdk-use), [lib add](#lib-add) | Change its settings |
| [list](#list), [test](#test), [watch](#watch) | List and run its testbenches |
| [lock](#lock), [clean](#clean) | Record the tools' versions, and remove generated files |
| [completions](#completions) | Complete command names in your shell |

Except for `new` and `init`, these commands use
the workspace of the current folder or the nearest one above it, or the one that `--workspace <dir>` names.

## new

Make a new workspace folder, with a workspace file, a `.gitignore`, a git repository and a script for build services.

```sh
lunarschem-cli new my-chip --pdk sky130A
lunarschem-cli new my-block --kind digital --pdk sky130A
```

| Option | What it does |
| --- | --- |
| `--kind analog\|digital\|mixed` | What to start with. `analog`, the default, has a `designs` folder. `digital` has a counter in Verilog and its testbench. `mixed` has both. |
| `--name <name>` | The project's name. The folder's name unless set. |
| `--pdk <name>` | The PDK. |
| `--yaml` | Write the workspace file as YAML instead of TOML. |
| `--no-git` | Do not make a git repository. |
| `--no-hooks` | Leave out the git hook that runs `check` before each commit. |
| `--no-ci` | Leave out `ci/check.sh`, which runs `check` and `test`. |

## init

Add a workspace file to a folder that is there already. An `xschemrc` in it is converted: its libraries and settings
go into the new file. Go into the folder first:

```sh
cd my-old-design
lunarschem-cli init
```

| Option | What it does |
| --- | --- |
| `[<dir>]` | Another folder than the current one. For a folder with an `xschemrc`, go into it instead. |
| `--name <name>` | The project's name. The folder's name unless set. |
| `--yaml` | Write YAML instead of TOML. |
| `--force` | Write the file again when there is one. This replaces your settings. |

## check

Check the workspace file, and that the testbenches, library folders, tools and members it names are there.

```sh
lunarschem-cli check
```

It has `--json`.

## doctor

Check this computer: the tools, their versions, and whether mixed analog and digital runs work.

```sh
lunarschem-cli doctor
```

| Option | What it does |
| --- | --- |
| `--fix` | Offer safe fixes, one by one: make missing library folders, keep the local workspace file out of git. |
| `--yes` | With `--fix`: say yes to all. |
| `--json` | Print the report as JSON. |

## tools

List the tools in use with their paths and [where each came from](/toolchains/finding-tools/).

```sh
lunarschem-cli tools --versions
```

`--versions` asks each program for its version, which takes a moment. It also has `--json`.

## config

Read and change single settings of the workspace file. In the `my-amp` folder:

```sh
lunarschem-cli config list
lunarschem-cli config get project.name
lunarschem-cli config set corners.hot.temperature 125
lunarschem-cli config unset corners.hot
lunarschem-cli config set tools.ngspice /opt/ngspice/bin/ngspice --local
lunarschem-cli config unset tools.ngspice --local
```

| Command | What it does |
| --- | --- |
| `config list` | List all settings, and which file each comes from. |
| `config get <key>` | Print one setting. |
| `config set <key> <value>` | Change one. The rest of the file stays as it is, in TOML its comments too. |
| `config unset <key>` | Remove one. |

`--local` writes to the local file, for this computer only. `list` and `get` have `--json`. Check the spelling of a
key: a name that LunarSchem does not know is written too, and does nothing.

## pdk use

Set the workspace's PDK.

```sh
lunarschem-cli pdk use sky130A --corner tt
```

| Option | What it does |
| --- | --- |
| `--corner <corner>` | The default corner. |
| `--root <dir>` | Where the PDKs are on this computer. It always goes into the local file. |
| `--local` | Write the PDK and corner to the local file too. |

## lib add

Add a symbol library folder to the workspace.

```sh
lunarschem-cli lib add parts
```

`--local` writes it to the local file.

## list

List the workspace's testbenches, corners and members.

```sh
lunarschem-cli list
```

It has `--json`.

## test

Simulate the workspace's testbenches at their corners, and check their limits. To try it, add a testbench to the
workspace file of `my-amp`:

```toml
[testbenches.step]
file = "designs/tb_amp.lsch"
limits = { "v(vout)" = { min = 0.7, max = 1.2 } }
```

```sh
lunarschem-cli test
lunarschem-cli test step --circuit layout
```

Name one or more testbenches to run only those. A limit names a signal, whose every value must stay within it, or a
`.meas` of the schematic.

| Option | What it does |
| --- | --- |
| `--corner <name>` | Run only this one of the testbench's corners. |
| `--circuit schematic\|layout\|both` | As for [sim](/reference/cli/#sim). It goes before the `circuit` in the workspace file. |
| `--timeout <secs>` | Stop a simulation that takes longer. It goes before the `timeout` in the workspace file. |
| `--json` | Print the results as JSON. |

## clean

Remove the workspace's generated output: its `simulation` folder, and the netlist folder that `netlist.netlist_dir`
names when it is inside the workspace.

```sh
lunarschem-cli clean --dry-run
lunarschem-cli clean
```

| Option | What it does |
| --- | --- |
| `--dry-run` | Only say what would go. |
| `--hdl-cache` | Also remove the compiled Verilog and VHDL that LunarSchem keeps for all projects. They are made again when needed. |

## lock

Write the versions of the tools and the PDK's name into `lunarschem.lock`. Commit it, and `--check` tells you when
another computer's tools differ.

```sh
lunarschem-cli lock
lunarschem-cli lock --check
```

## watch

Run `check` or `test` again when the workspace file or a testbench's own file changes. Changes in a subcircuit or
symbol are not seen. To stop, press <kbd>Ctrl</kbd>+<kbd>C</kbd>.

```sh
lunarschem-cli watch test
```

`watch` alone runs `check`. `--interval <secs>` is how often it looks: every second unless set, 0.2 at least.

## completions

Print a script that lets your shell complete the names of commands and files.

```sh
lunarschem-cli completions bash > ~/.lunarschem-completion.bash
echo 'source ~/.lunarschem-completion.bash' >> ~/.bashrc
```

It knows `bash`, `zsh` and `fish`. For zsh, save it as `_lunarschem-cli` in a folder of your `fpath`; for fish, as
`~/.config/fish/completions/lunarschem-cli.fish`.
