/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                brand: {
                    cherry: '#D30F40', // Deep cherry red
                    grape: '#6A3C94',  // Grape purple
                    ginger: '#E8B931', // Lemon/Ginger yellow
                    dark: '#1A1A1A',
                    light: '#F5F5F0',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Oswald', 'sans-serif'], // Strong uppercase font for headers
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-out forwards',
                'fade-out': 'fadeOut 0.5s ease-out forwards',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                fadeOut: {
                    '0%': { opacity: '1' },
                    '100%': { opacity: '0' },
                }
            }
        },
    },
    plugins: [],
}
