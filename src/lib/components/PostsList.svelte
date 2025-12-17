<script>
    let { posts = [] } = $props();
</script>

{#each posts as post}
    <article class="mb-10">
        <a href="/posts/{post.slug}" class="font-bold text-xl">
            {post.title}
        </a>
        <div class="mx-1 mb-2 text-sm text-gray-400">
            posted on: {post.date}
        </div>
        {#if post.excerpt}
            {post.excerpt}
            <br />
        {/if}
        <div class="mx-1 mt-2 text-sm text-gray-400">
            topic{post.categories.length > 1 ? "s" : ""}:
            {#each post.categories as category, index}
                <a href="/posts/topics/{category}/" class="">
                    {category}
                </a>
                {index < post.categories.length - 1 ? ", " : ""}
            {/each}
        </div>
    </article>
{/each}
