// site info
export const siteTitle = "Site Title";
export const siteDescription = "a site description can go here";
export const siteDomain = "sitedomain.com";
export const siteAuthor = "Your Name";

// posts per page
// this controls how many posts are displayed on the /posts page
// the /posts/page/X route shows the rest of your posts
export const postsPerPage = 4;

// main nav (also footer and mobile nav)
// you can add new pages, or edit these ones
export const topNavItems = [
    {
        title: "Posts",
        route: "/posts"
    },
    {
        title: "Topics",
        route: "/posts/topics"
    },
    {
        title: "About",
        route: "/about"
    }
];

export const footerNavItems = [
    {
        title: "Posts",
        route: "/posts"
    },
    {
        title: "Topics",
        route: "/posts/topics"
    },
    {
        title: "About",
        route: "/about"
    },
    {
        title: "RSS Feed",
        route: "/api/rss.xml"
    }
];

// analytics
// place a Google Analytics property ID here if you want
export const googleAnalyticsId = "";
