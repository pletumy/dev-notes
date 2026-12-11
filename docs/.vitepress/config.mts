import { defineConfig } from "vitepress";
import sidebar from "./sidebar.json";

export default defineConfig({
  title: "Dev Notes",
  description: "Ghi chú học tập cá nhân",
  lang: "vi",
  base: "/dev-notes/",

  themeConfig: {
    nav: [
      { text: "Home", link: "/" },
      { text: "Cloud", link: "/cloud/" },
      { text: "SWE", link: "/swe/" },
      { text: "AI", link: "/ai/foundation" },
      { text: "Astro", link: "/astro/" },
      { text: "Philosophy", link: "/philosophy/" },
    ],
    sidebar,
    search: {
      provider: "local",
    },
    outline: {
      level: [2, 3],
    },
  },
});
