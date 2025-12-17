<script>
    import PostsList from "$lib/components/PostsList.svelte";
    import Pagination from "$lib/components/Pagination.svelte";
    import { siteTitle, siteDescription } from "$lib/config";

    let { data } = $props();
</script>

<svelte:head>
    <title>{siteTitle} - Posts</title>
    <meta name="description" content={siteDescription} />
</svelte:head>

<h1>Posts</h1>
<PostsList posts={data.posts} />
<Pagination currentPage={1} totalPosts={data.postCount} />
