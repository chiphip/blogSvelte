import fetchPosts from "$lib/assets/js/fetchPosts";

export const load = async () => {
    const { posts, postCount } = await fetchPosts();

    return { posts, postCount };
};
