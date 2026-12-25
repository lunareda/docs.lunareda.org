// SPDX-License-Identifier: GPL-3.0-or-later
// The downloads of the tutorials, made from the folder examples/ whenever the site is built.
import type { APIRoute } from "astro";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { zip } from "./zip";

const ROOT = join(process.cwd(), "examples");

function send(body: Buffer, type: string): Response {
  return new Response(new Uint8Array(body), { headers: { "Content-Type": type } });
}

/** One sheet, as it is. */
export function sheet(path: string): APIRoute {
  return () => send(readFileSync(join(ROOT, path)), "text/plain; charset=utf-8");
}

/** A zip of a whole workspace. */
export function workspace(name: string): APIRoute {
  return () => {
    const files = readdirSync(join(ROOT, name), { recursive: true, withFileTypes: true })
      .filter((file) => file.isFile() && file.name !== ".DS_Store")
      .map((file) => join(file.parentPath, file.name).slice(ROOT.length + 1).replaceAll("\\", "/"))
      .sort()
      .map((path) => ({ name: path, data: readFileSync(join(ROOT, path)) }));
    return send(zip(files), "application/zip");
  };
}
