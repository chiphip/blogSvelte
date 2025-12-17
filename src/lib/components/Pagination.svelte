<script>
    import { postsPerPage } from "$lib/config";

    let { currentPage, totalPosts, path = "/posts/page" } = $props();

    let pagesAvailable = $derived(Math.ceil(totalPosts / postsPerPage));

    const isCurrentPage = (page) => page == currentPage;
    const pagebutton = "px-3 py-2 border hover:bg-yellow-500 hover:text-zinc-900 rounded-md";
</script>

{#key currentPage}
    {#if pagesAvailable > 1}
        <nav aria-label="pagination navigation" class="my-10">
            {#if currentPage > 1}
                <a href="{path}/{currentPage - 1}" aria-label="previous page" class={pagebutton}>previous page</a>
            {/if}
            {#if currentPage < pagesAvailable}
                <a href="{path}/{currentPage + 1}" aria-label="next page" class={pagebutton}>next page</a>
            {/if}
        </nav>
    {/if}
{/key}
