import { error } from "@sveltejs/kit";
import fetchPosts from "$lib/assets/js/fetchPosts";

export const load = async ({ params }) => {
    try {
        const post = await import(`$lib/posts/${params.post}.md`);
        const { posts, postCount } = await fetchPosts({ limit: 3, exclude: params.post });

        return {
            posts,
            postCount,
            PostContent: post.default,
            meta: { ...post.metadata, slug: params.post }
        };
    } catch (err) {
        error(404, "Not Found");
    }
};
