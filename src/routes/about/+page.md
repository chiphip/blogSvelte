<script>
    import { siteTitle } from "$lib/config";
    const pageName = "About"; // set a page name here
    const pageDesc = "This is an about page!"; // set a page description here
</script>

<svelte:head>
    <title>{siteTitle} - {pageName}</title>
    <meta name="description" content={pageDesc} />
</svelte:head>

# About

This is an about page! It shows how you can create arbitary pages. Simply place a folder in the routes directory and place a `+page.md` file there. Now you can simply use markdown to create a new page. And this is an addition to check git updates!
