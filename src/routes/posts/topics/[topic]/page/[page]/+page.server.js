import { redirect } from "@sveltejs/kit";
import fetchPosts from "$lib/assets/js/fetchPosts";

export const load = async ({ url, params, fetch }) => {
    const page = parseInt(params.page) || 1;
    const category = params.topic;

    if (page <= 1) {
        redirect(301, `/posts/topics/${category}`);
    }

    const { posts, postCount } = await fetchPosts({ category, page });

    return {
        posts,
        postCount,
        page,
        category
    };
};
