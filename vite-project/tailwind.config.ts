/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    plugins: [require("daisyui")],
    daisyui: {
        themes: [
            {
                cuisine: {
                    "primary": "#d97706",
                    "primary-content": "#ffffff",
                    "secondary": "#b45309",
                    "secondary-content": "#ffffff",
                    "accent": "#f59e0b",
                    "accent-content": "#1a1a1a",
                    "neutral": "#292524",
                    "base-100": "#fdfaf6",
                    "base-200": "#f5ede0",
                    "base-300": "#e8d5bc",
                    "base-content": "#1c1917",
                    "info": "#0ea5e9",
                    "success": "#22c55e",
                    "warning": "#f59e0b",
                    "error": "#ef4444",
                },
            },
        ],
    },
}
