<script>
    import { siteTitle, siteDescription } from "$lib/config.js";

    let { data } = $props();
    const { uniqueCategories } = data;
</script>

<svelte:head>
    <title>{siteTitle} - Topics</title>
    <meta name="description" content={siteDescription} />
</svelte:head>

<div>
    <h1>Topics</h1>

    <ul>
        {#each uniqueCategories as category}
            <li>
                <a href="/posts/topics/{category.title}">
                    {category.title}
                </a>
                ({category.count})
            </li>
        {/each}
    </ul>
</div>
