import { resolve } from "path";
import { defineConfig } from "vite";

export default defineConfig({
    build: {
        outDir: resolve(import.meta.dirname, "dist"),
        emptyOutDir: true,
        target: "es2019",
        minify: true,
        lib: {
            entry: resolve(import.meta.dirname, "resources/js/tool.js"),
            name: "NovaMenuCollapsed",
            formats: ["iife"],
            fileName: () => "js/tool.js",
        },
    },
});
