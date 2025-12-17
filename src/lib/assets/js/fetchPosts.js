import { postsPerPage } from "$lib/config";

const fetchPosts = async ({ limit = postsPerPage, page = 1, category = "", exclude = "" } = {}) => {
    const posts = await Promise.all(
        Object.entries(import.meta.glob("/src/lib/posts/*.md")).map(async ([path, resolver]) => {
            const { metadata } = await resolver();
            const slug = path.split("/").pop().slice(0, -3);
            return { ...metadata, slug };
        })
    );

    let sortedPosts = posts.filter((post) => post.active && post.slug !== exclude).sort((a, b) => new Date(b.date) - new Date(a.date));

    let postCount = sortedPosts.length;

    if (category) {
        sortedPosts = sortedPosts.filter((post) => post.categories.includes(category));
        postCount = sortedPosts.length;
    }

    const offset = page * postsPerPage - postsPerPage;
    sortedPosts = sortedPosts.slice(offset);

    if (limit && limit < sortedPosts.length && limit != -1) {
        sortedPosts = sortedPosts.slice(0, limit);
    }

    sortedPosts = sortedPosts.map((post) => ({
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        date: post.date,
        categories: post.categories
    }));

    return {
        posts: sortedPosts,
        postCount
    };
};

export default fetchPosts;
