<script>
    import { page } from "$app/state";
    import { siteTitle, topNavItems } from "$lib/config";
</script>

<svelte:head>
    <title>{siteTitle} - Error</title>
</svelte:head>

<h2>{page.status} {page.error.message}</h2>

<p><strong>Sorry!</strong> Maybe try one of these links?</p>
<nav>
    {#each topNavItems as item, index}
        <a href={item.route}>{item.title}</a> {index < topNavItems.length - 1 ? " - " : ""}
    {/each}
</nav>
