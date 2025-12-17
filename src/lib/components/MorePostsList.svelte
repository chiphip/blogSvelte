<script>
    let { posts = [] } = $props();
</script>

{#if posts.length}
    <div class="my-10">
        <strong><span class="text-lg">More Posts:</span></strong>
        <hr />
        {#each posts as post}
            <article class="mb-10">
                <a href="/posts/{post.slug}" class="font-bold text-xl">
                    {post.title}
                </a>
                <div class="mx-1 mb-2 text-gray-400">
                    posted on: {post.date}
                </div>
            </article>
        {/each}
    </div>
{/if}
