---
title: Updates
description: How LunarSchem finds, checks and installs a new version, and how to turn the daily check off.
---

The desktop app tells you when a new version of LunarSchem is out and installs it for you. The web
app updates itself when you reload it.

## How it works

1. **Check.** About twenty seconds after start, and then at most once a day, LunarSchem reads a
   short list of the newest release from the releases page. The list is signed with LunarSchem's
   own key, and the app ignores a list without a valid signature.
2. **Notice.** When a newer version is out, a notice in the corner shows its version and release
   notes, with **Update**, **Later** and **Skip This Version**.
3. **Download.** **Update** downloads the file for your system and install kind while you keep
   working. The file is used only if its size and SHA-256 match the signed list.
4. **Restart.** When the download is ready, the notice offers **Restart Now** (**Install Now** for
   the Windows installer, **Open Installer** for a `.deb` package), or **Later**. LunarSchem swaps
   in the new version and opens it. If you have unsaved work, it asks first: **Save** (**Save All**
   for several documents) keeps your changes, **Quit Without Saving** loses them, and **Cancel**
   keeps LunarSchem open and the update ready.

Nothing is downloaded or installed until you click. A check that fails, or finds a version you
skipped, shows nothing.

## Check now

- **macOS:** **LunarSchem > Check for Updates** in the menu bar.
- **Windows and Linux:** **File > Check for Updates**.
- **Anywhere:** the command palette (<kbd>Ctrl</kbd>+<kbd>K</kbd>), "Check for Updates".

## Turn it off

**Preferences > Updates** (<kbd>Ctrl</kbd>+<kbd>,</kbd>) has the switch for the daily check, on by
default. It also shows a version you skipped, and has **Check Now**.

## How each install kind updates

| Installed from | What the update does |
| --- | --- |
| macOS `.dmg` | Copies the new app next to the old one in **Applications** and swaps them at restart. A copy running from the disk image is asked to move to **Applications** first |
| Windows `.msi` | Quits, runs the new installer (Windows asks for permission) and starts again |
| `.zip` or `.tar.gz` folder | Unpacks the new version and replaces the program files at restart; files you added to the folder stay |
| AppImage | Writes the new file beside the old one and renames it over it |
| Linux `.deb` | Downloads and checks the package, then opens it in your system's software installer and shows the `sudo apt install` command to run instead |
| Built from source | Shows the release and a link to its page |

## If an update does not go through

Your version stays as it is until the new one is in place, so you can always try again.

- **The restart fails with "cannot put the new app in place":** another LunarSchem window was opened while the update
  was waiting for **Restart Now**, and cleared it away. Click **Check Now** and update again, and open no other
  LunarSchem window before the restart.
- **On Windows, LunarSchem stays closed after Install Now:** the installer did not get the administrator's permission.
  Start LunarSchem again and update when you like.
- **"invalid peer certificate":** LunarSchem trusts the certificates that your system trusts, also on a network that
  inspects traffic. If you still see this message, the network's certificate is missing from the system's store.

## What the check sends

The check is an ordinary download from the releases page, so the server sees your network address
and the app's version. Nothing about you or your designs is sent. See
[Licences and privacy](/reference/about/).

## The web app

[schem.lunareda.org](https://schem.lunareda.org) fetches new files when a new version is out.
Reload the page, or close every LunarSchem window and open it again, to start it.
