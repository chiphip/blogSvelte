<script>
    import { siteTitle, siteDomain, siteAuthor } from "$lib/config";
    import MorePostsList from "$lib/components/MorePostsList.svelte";
    let { data } = $props();

    const { posts, postCount, PostContent } = data;
    const { title, excerpt, date, updated, categories, author = siteAuthor } = data.meta;
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: title,
        author: [
            {
                "@type": "Person",
                name: author
            }
        ],
        datePublished: date,
        dateModified: updated ?? "",
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": "https://" + siteDomain + data.path
        }
    };
</script>

<svelte:head>
    <title>{siteTitle} - {title}</title>
    <meta name="description" content={excerpt} />
    <meta property="og:type" content="article" />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={excerpt} />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={excerpt} />
    {@html `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`}
</svelte:head>

<article class="post">
    <h1>{title}</h1>

    {#if categories}
        <aside class="text-gray-400">
            topic{categories.length > 1 ? "s" : ""}:
            {#each categories as category, index}
                <a href="/posts/topics/{category}/">
                    {category}
                </a>
                {index < categories.length - 1 ? ", " : ""}
            {/each}
        </aside>
    {/if}
    <div class="text-gray-400">
        published:
        {date}
        {#if updated && date != updated}
            - updated:
            {updated}
        {/if}
    </div>
    <hr />

    <PostContent />

    <MorePostsList {posts} />

    <div class="mt-10">
        <a href="/posts">&larr; back to posts</a>
    </div>
</article>
