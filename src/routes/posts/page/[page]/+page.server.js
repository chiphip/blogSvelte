import { redirect } from "@sveltejs/kit";
import fetchPosts from "$lib/assets/js/fetchPosts";

export const load = async ({ params }) => {
    const page = parseInt(params.page) || 1;

    if (page <= 1) {
        redirect(301, "/posts");
    }

    const { posts, postCount } = await fetchPosts({ page });

    return {
        posts,
        postCount,
        page
    };
};
