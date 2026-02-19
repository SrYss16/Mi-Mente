import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                menta: {
                    green: '#58cc02',
                    greenDark: '#46a302',
                    purple: '#ce82ff',
                    purpleDark: '#a568cc',
                    blue: '#1cb0f6',
                    blueDark: '#1480b3',
                    orange: '#ff9600',
                    orangeDark: '#cc7a00',
                    red: '#ff4b4b',
                    redDark: '#cc3b3b',
                    gray: '#f0f4f8',
                    grayDark: '#afafaf',
                    text: '#3c3c3c'
                }
            },
            borderRadius: {
                'bubble': '16px',
            },
            boxShadow: {
                'btn-green': '0 5px 0 0 #46a302',
                'btn-purple': '0 5px 0 0 #a568cc',
                'btn-blue': '0 5px 0 0 #1480b3',
                'btn-orange': '0 5px 0 0 #cc7a00',
                'btn-red': '0 5px 0 0 #cc3b3b',
                'btn-gray': '0 5px 0 0 #e5e5e5',
                'bubbly': '0 4px 0 0 rgba(0, 0, 0, 0.1)',
            }
        },
    },
    plugins: [],
};
export default config;
