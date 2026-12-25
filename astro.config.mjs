// SPDX-License-Identifier: GPL-3.0-or-later
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  site: "https://docs.ferromicro.org",
  trailingSlash: "always",
  devToolbar: { enabled: false },
  build: { format: "directory" },
  integrations: [
    starlight({
      title: "FerroMicro docs",
      description: "How to install and use FerroSchem, with FerroSignal and FerroLayout.",
      logo: { light: "./src/assets/logo-light.svg", dark: "./src/assets/logo-dark.svg", replacesTitle: false },
      favicon: "/favicon.svg",
      customCss: ["./src/styles/oxide.css"],
      components: {
        Footer: "./src/components/Footer.astro",
        Search: "./src/components/Search.astro",
        SocialIcons: "./src/components/SocialIcons.astro",
        ThemeSelect: "./src/components/ThemeSelect.astro",
      },
      social: [{ icon: "github", label: "FerroMicro on GitHub", href: "https://github.com/ferromicro" }],
      editLink: { baseUrl: "https://github.com/ferromicro/docs.ferromicro.org/edit/main/" },
      lastUpdated: false,
      pagefind: true,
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
            { label: "How FerroSchem finds tools", slug: "toolchains/finding-tools" },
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
            { label: "Read waveforms in FerroSignal", slug: "guides/ferrosignal" },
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
            { label: "Commands", slug: "reference/commands" },
            { label: "File formats", slug: "reference/file-formats" },
            { label: "Licences and privacy", slug: "reference/about" },
          ],
        },
      ],
    }),
  ],
});
