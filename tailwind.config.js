/** @type {import('tailwindcss').Config} */
export default {
    content: ["./src/**/*.{html,js,svelte,ts}"],
    theme: {
        fontFamily: {
            sans: ["Verdana", "sans-serif"],
            serif: ["Merriweather", "serif"],
            mono: ["monospace"]
        },

        container: {
            center: true,
            screens: {
                sm: "480px", // decreased from 540px
                md: "640px", // decreased from 720px
                lg: "750px", // decreased from 960px
                xl: "800px", // decreased from 1140px
                "2xl": "1000px" // decreased from 1320px
            }
        },
        extend: {}
    },
    plugins: []
};
