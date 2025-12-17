<script>
    import { store } from "$lib/assets/js/store.svelte";
    import Header from "$lib/components/Header.svelte";
    import Footer from "$lib/components/Footer.svelte";
    import Analytics from "$lib/components/Analytics.svelte";
    import { siteTitle, siteDomain } from "$lib/config.js";
    import "../app.css";
    let { data, children } = $props();
    $effect(() => {
        store.currentPage = data.path;
    });
</script>

<svelte:head>
    <link rel="stylesheet" href="/css/prism.css" />
    <link rel="canonical" href={"https://" + siteDomain + data.path} />
    <link rel="alternate" type="application/rss+xml" title={siteTitle} href="http://{siteDomain}/api/rss.xml" />
</svelte:head>

<div class="layout container max-w-5xl px-4">
    <Header />
    {#key data.path}
        <main id="main" tabindex="-1">
            {@render children?.()}
        </main>
    {/key}
    <Footer />
</div>

<Analytics />
