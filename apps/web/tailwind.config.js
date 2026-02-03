/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#06C755", // LINE Green
                "primary-dark": "#05b34c",
                "secondary": "#111111",
                "light-gray": "#F2F2F2",
                "border-gray": "#E8E8E8",
                "text-primary": "#1E1E1E",
                "text-secondary": "#8B8B8B",
                "bubble-incoming": "#F2F2F2",
            },
            fontFamily: {
                "sans": ["Inter", "sans-serif"],
                "display": ["Inter", "sans-serif"]
            },
            borderRadius: {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "2xl": "1rem",
                "3xl": "1.5rem",
                "full": "9999px"
            },
            boxShadow: {
                'soft': '0 2px 12px rgba(0, 0, 0, 0.04)',
                'floating': '0 8px 30px rgba(0, 0, 0, 0.12)',
            }
        },
    },
    plugins: [
        require('@tailwindcss/forms'),
        require('@tailwindcss/container-queries')
    ],
}
