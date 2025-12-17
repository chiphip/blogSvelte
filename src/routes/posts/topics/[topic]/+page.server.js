import fetchPosts from "$lib/assets/js/fetchPosts";

export const load = async ({ params }) => {
    const page = parseInt(params.page) || 1;
    const category = params.topic;

    const { posts, postCount } = await fetchPosts({ category });

    return {
        posts,
        postCount,
        page,
        category
    };
};
