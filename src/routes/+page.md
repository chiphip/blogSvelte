<script>
    import { siteTitle, siteDescription } from "$lib/config";
    import PostsList from "$lib/components/PostsList.svelte";
    import Pagination from "$lib/components/Pagination.svelte";
    let { data } = $props();
</script>

<svelte:head>
    <title>{siteTitle}</title>
    <meta name="description" content={siteDescription} />
</svelte:head>

# Welcome Home

This is the home page. You can make it your own, or display posts here, as below.

Remote the `<PostsList />` and `<Pagination />` components if you don't want to display posts here.

---

<PostsList posts={data.posts} />

<Pagination currentPage={1} totalPosts={data.postCount} />
