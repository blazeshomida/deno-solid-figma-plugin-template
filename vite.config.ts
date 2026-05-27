import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import solid from "vite-plugin-solid";
import { viteSingleFile } from "vite-plugin-singlefile";

const rootDir = dirname(fileURLToPath(import.meta.url));

const pluginConfig = defineConfig({
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2017",

    // Build the Figma sandbox entry separately from the UI.
    // vite-plugin-singlefile disables code splitting, so the UI build
    // cannot share a multi-input build with src/main.ts.
    lib: {
      entry: resolve(rootDir, "src/main.ts"),
      name: "FigmaPlugin",
      formats: ["iife"],
      fileName: () => "main.js",
    },
  },
});

const uiConfig = defineConfig({
  plugins: [
    solid(),
    viteSingleFile(),
  ],

  build: {
    outDir: "dist",
    // Keep dist/main.js from the plugin build.
    emptyOutDir: false,
    target: "es2020",
    cssCodeSplit: false,

    rolldownOptions: {
      input: resolve(rootDir, "index.html"),
    },
  },
});

export default defineConfig(({ mode }) => {
  if (mode === "plugin") {
    return pluginConfig;
  }

  return uiConfig;
});
