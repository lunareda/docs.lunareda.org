// SPDX-License-Identifier: GPL-3.0-or-later
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  site: "https://docs.ferroeda.org",
  trailingSlash: "always",
  build: { format: "directory" },
  integrations: [
    starlight({
      title: "FerroEDA docs",
      description: "How to install and use FerroSchem and FerroWave.",
      logo: { light: "./src/assets/logo-light.svg", dark: "./src/assets/logo-dark.svg", replacesTitle: false },
      favicon: "/favicon.svg",
      customCss: ["./src/styles/oxide.css"],
      components: {
        Footer: "./src/components/Footer.astro",
        SocialIcons: "./src/components/SocialIcons.astro",
      },
      social: [{ icon: "github", label: "FerroEDA on GitHub", href: "https://github.com/ferro-eda" }],
      editLink: { baseUrl: "https://github.com/ferro-eda/docs.ferroeda.org/edit/main/" },
      lastUpdated: false,
      pagefind: true,
      sidebar: [
        {
          label: "Start here",
          items: [
            { label: "Install", slug: "start/install" },
            { label: "Your first schematic", slug: "start/first-schematic" },
            { label: "Video tutorials", slug: "start/tutorials" },
          ],
        },
        {
          label: "Guides",
          items: [
            { label: "Work with xschem files", slug: "guides/xschem" },
            { label: "Set up a PDK", slug: "guides/pdks" },
            { label: "Simulate with ngspice", slug: "guides/simulation" },
            { label: "Read waveforms in FerroWave", slug: "guides/ferrowave" },
            { label: "Check a layout", slug: "guides/layout" },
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
          ],
        },
      ],
    }),
  ],
});
