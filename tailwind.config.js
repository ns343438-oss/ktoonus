/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'ktoon-blue': '#22B1ED', // Brand color reference
                'naver-green': '#00D564', // Naver reference (if needed, but probably stick to KTOON style)
                'dark-gray': '#333333',
            },
        },
    },
    plugins: [],
}
