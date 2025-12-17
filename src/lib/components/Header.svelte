<script>
    import { siteTitle, topNavItems } from "$lib/config";
    import DarkMode from "$lib/components/DarkMode.svelte";
</script>

<header class="pt-5">
    <div class="container mx-auto">
        <a href="/" class="text-2xl font-bold">
            {siteTitle}
        </a>
        <div class="flex flex-col xs:flex-row xs:justify-between xs:items-center">
            <nav class="flex flex-col sm:flex-row sm:space-x-6">
                {#each topNavItems as item}
                    <a href={item.route} class="my-1">{item.title}</a>
                {/each}
            </nav>

            <div class="">
                <DarkMode />
            </div>
        </div>
    </div>
</header>
<hr />
