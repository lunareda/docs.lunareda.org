// SPDX-License-Identifier: GPL-3.0-or-later
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  site: "https://docs.lunareda.org",
  trailingSlash: "always",
  devToolbar: { enabled: false },
  build: { format: "directory" },
  integrations: [
    starlight({
      title: "LunarEDA docs",
      description: "How to install and use LunarSchem, with LunarWave and LunarLayout.",
      logo: { light: "./src/assets/logo-light.svg", dark: "./src/assets/logo-dark.svg", replacesTitle: false },
      favicon: "/lunareda-favicon.svg",
      customCss: ["./src/styles/oxide.css"],
      components: {
        Footer: "./src/components/Footer.astro",
        Search: "./src/components/Search.astro",
        SocialIcons: "./src/components/SocialIcons.astro",
        ThemeSelect: "./src/components/ThemeSelect.astro",
      },
      social: [{ icon: "github", label: "LunarEDA on GitHub", href: "https://github.com/lunareda" }],
      editLink: { baseUrl: "https://github.com/lunareda/docs.lunareda.org/edit/main/" },
      lastUpdated: false,
      pagefind: true,
      routeMiddleware: "./src/routeData.ts",
      sidebar: [
        {
          label: "Start here",
          items: [
            { label: "Your first schematic", slug: "start/first-schematic" },
            { label: "Analog: an amplifier", slug: "start/analog-amplifier" },
            { label: "Digital: a PWM block", slug: "start/digital-pwm" },
            { label: "Mixed: Verilog and transistors", slug: "start/mixed-led-driver" },
            { label: "Tutorials and examples", slug: "start/tutorials" },
          ],
        },
        {
          label: "Install",
          items: [
            { label: "Overview", slug: "install" },
            { label: "macOS", slug: "install/macos" },
            { label: "Windows", slug: "install/windows" },
            { label: "Linux", slug: "install/linux" },
            { label: "Web app", slug: "install/web" },
            { label: "Updates", slug: "install/updates" },
            { label: "Untested systems", slug: "install/untested" },
          ],
        },
        {
          label: "Toolchains",
          items: [
            { label: "Overview", slug: "toolchains" },
            { label: "macOS", slug: "toolchains/macos" },
            { label: "Windows", slug: "toolchains/windows" },
            { label: "Linux", slug: "toolchains/linux" },
            { label: "Web app", slug: "toolchains/web" },
            { label: "How LunarSchem finds tools", slug: "toolchains/finding-tools" },
          ],
        },
        {
          label: "Guides",
          items: [
            { label: "Find your way around", slug: "guides/window" },
            { label: "Draw a schematic", slug: "guides/drawing" },
            { label: "Symbols and subcircuits", slug: "guides/subcircuits" },
            { label: "Workspaces", slug: "guides/workspaces" },
            { label: "Set up a PDK", slug: "guides/pdks" },
            { label: "Work with xschem files", slug: "guides/xschem" },
            { label: "Simulate with ngspice", slug: "guides/simulation" },
            { label: "External component models", slug: "guides/models" },
            { label: "Verilog and VHDL", slug: "guides/digital" },
            { label: "Read waveforms in LunarWave", slug: "guides/lunarwave" },
            { label: "Draw and check a layout", slug: "guides/layout" },
            { label: "Script with Python and Tcl", slug: "guides/python" },
            { label: "Undo history and recovery", slug: "guides/history" },
            { label: "Use it on a phone or tablet", slug: "guides/phone" },
            { label: "Use your own AI agent", slug: "guides/agents" },
          ],
        },
        {
          label: "Reference",
          items: [
            { label: "Keyboard shortcuts", slug: "reference/shortcuts" },
            { label: "Command line", slug: "reference/cli" },
            { label: "Command line for workspaces", slug: "reference/cli-workspaces" },
            { label: "LunarLayout and LunarWave programs", slug: "reference/cli-own-apps" },
            { label: "Commands", slug: "reference/commands" },
            { label: "MCP tools", slug: "reference/mcp-tools" },
            { label: "File formats", slug: "reference/file-formats" },
            { label: "PDK compatibility", slug: "reference/pdk-compatibility" },
            { label: "Licences and privacy", slug: "reference/about" },
          ],
        },
      ],
    }),
  ],
});
