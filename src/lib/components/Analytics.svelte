<script>
    import { browser } from "$app/environment";
    import { googleAnalyticsId } from "$lib/config";

    const onGoogleAnalyticsLoad = () => {
        window.dataLayer = window.dataLayer || [];
        window.gtag = function () {
            dataLayer.push(arguments);
        };
        gtag("js", new Date());
        gtag("config", googleAnalyticsId);
    };
</script>

{#if googleAnalyticsId && browser && window}
    <script async src="https://www.googletagmanager.com/gtag/js?id={googleAnalyticsId}" onload={onGoogleAnalyticsLoad}></script>
{/if}
