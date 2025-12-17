import adapter from "@sveltejs/adapter-static";
import htmlMinifierAdaptor from "sveltekit-html-minifier";
import { mdsvex } from "mdsvex";
import enhancedImage from "@lzinga/mdsvex-enhanced-images";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeSlug from "rehype-slug";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";

/** @type {import('@sveltejs/kit').Config} */
const config = {
    extensions: [".svelte", ".md"],
    preprocess: [
        vitePreprocess(),
        mdsvex({
            extensions: [".md"],
            remarkPlugins: [[enhancedImage, {}]],
            rehypePlugins: [rehypeSlug, rehypeAutolinkHeadings]
        })
    ],
    kit: {
        adapter: htmlMinifierAdaptor(adapter()),
        prerender: {
            entries: ["*", "/posts/page/1", "/posts/topics/topic/page", "/posts/topics/topic/page/1"]
        }
    }
};

export default config;
