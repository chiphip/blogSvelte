import { sveltekit } from "@sveltejs/kit/vite";
import { enhancedImages } from "@sveltejs/enhanced-img";
import tailwindcss from "@tailwindcss/vite";

/** @type {import('vite').UserConfig} */
const config = {
    plugins: [sveltekit(), enhancedImages(), tailwindcss()],
    server: {
        fs: {
            allow: ["."]
        },
        host: true
    },
    build: {
        minify: "esbuild"
    }
};

export default config;
