<script>
    import PostsList from "$lib/components/PostsList.svelte";
    import Pagination from "$lib/components/Pagination.svelte";
    import { siteTitle, siteDescription, postsPerPage } from "$lib/config";

    let { data } = $props();
    const { posts, postCount, page } = data;

    let lowerBound = $derived(page * postsPerPage - (postsPerPage - 1) || 1);
    let upperBound = $derived(Math.min(page * postsPerPage, postCount));
</script>

<svelte:head>
    <title>{siteTitle} - Posts | {page}</title>
    <meta name="description" content={siteDescription} />
</svelte:head>

{#if posts.length}
    <h1>Posts {lowerBound}–{upperBound} of {postCount}</h1>
    <PostsList {posts} />
    <Pagination currentPage={page} totalPosts={postCount} />
{:else}
    <h1>Oops!</h1>
    <p>Sorry, no posts to show here.</p>
    <a href="/posts">back to blog</a>
{/if}
