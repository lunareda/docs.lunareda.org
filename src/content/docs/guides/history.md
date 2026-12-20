---
title: Undo history and recovery
description: Step back through every edit, bookmark and compare versions, keep undo history between sessions, and recover unsaved work after a crash.
---

FerroSchem keeps every edit as a step you can go back to, keeps that history when you close a file,
and keeps unsaved work safe if the app or the computer stops.

## Undo and redo

<kbd>Ctrl</kbd>+<kbd>Z</kbd> undoes, and <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> or
<kbd>Ctrl</kbd>+<kbd>Y</kbd> redoes. On macOS use <kbd>Cmd</kbd>. An edit made by an AI agent, a
script or a batch of commands is one step, so one undo takes it all back.

## The History panel

**View > History**, or <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>H</kbd>, lists every step of the open
document, newest at the top.

- Click a step to go back to it, and **Jump to Latest** to return.
- **Diff** shows what a step added, removed and changed.
- **Bookmark** names a step, so you can find it again; the **Bookmarks** filter lists them.
- **Restore** brings an old step back as a new edit at the top, keeping everything after it.
- **Clear History** drops every step but the current one.

Undo a few steps and then make a new edit, and the steps you undid would be lost. FerroSchem keeps
them as a branch instead: the History panel marks **Branch saved**, and **Recover Branch** brings
it back.

**View > History Timeline Bar** shows a slider along the bottom of the window to scrub through the
steps.

## Keep history between sessions

On the desktop, when you save or close a file, FerroSchem keeps its undo history. When you open the
same file again, unchanged, its steps and bookmarks come back. If the file was changed in the
meantime, by another program or by hand, the old history does not fit it any more and is left out.

- The newest 32 steps are kept, at most 8 MB per file.
- Steps from before the last change to a subcircuit sheet are left out, because undoing them would
  need that sheet's own file to change too.
- Saved branches are not kept after closing.
- The history is kept outside your design folder, in FerroSchem's settings folder (see the install
  page for your system). The web app keeps it in the browser's storage.

Turn it off with **Preferences > Editing > Keep undo history after closing**. **Delete Kept
Histories** removes what is kept.

## Recover unsaved work

A few seconds after each change, the desktop app writes every tab with unsaved edits to a recovery
file. If FerroSchem stops before you save, whether it crashed, the computer lost power, or you quit
with unsaved tabs, the next start asks **Recover Unsaved Work**:

- **Recover** opens the tabs again, unsaved, with their undo history.
- **Not Now** keeps the recovery file for the next start.
- **Discard** removes it.

Recovered tabs save to their own files as usual. The recovery file is removed once nothing is
unsaved. An [update](/install/updates/) that restarts FerroSchem uses the same recovery.

The web app saves open tabs to the browser's storage as you work, so a reload or a closed tab
brings them back.
