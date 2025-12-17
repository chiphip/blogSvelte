<script>
    import { siteAuthor, footerNavItems } from "$lib/config";
</script>

<footer class="py-5">
    <nav>
        <div class="flex flex-col xs:flex-row xs:justify-between xs:items-center">
            <nav class="flex flex-col sm:flex-row sm:space-x-6">
                {#each footerNavItems as item}
                    <a href={item.route} class="my-1">{item.title}</a>
                {/each}
            </nav>
        </div>
    </nav>

    <p>{new Date().getFullYear()} {siteAuthor}</p>
</footer>
