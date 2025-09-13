/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    main: '#4A6CFD',
                    dark: '#3b5bdb',
                },
                secondary: {
                    dark: '#000000',
                    light: '#555555',
                },
                accent: {
                    'soft-blue': '#E9F0FF',
                    yellow: '#FFD166',
                },
                background: {
                    main: '#FFFFFF',
                    subtle: '#F8F9FA',
                },
                status: {
                    success: '#28A745',
                    warning: '#FFC107',
                    error: '#DC3545',
                },
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            spacing: {
                'base': '8px',
            },
            borderRadius: {
                'base': '8px',
                'card': '12px',
            },
            boxShadow: {
                'soft': '0px 4px 12px rgba(0, 0, 0, 0.05)',
                'medium': '0px 8px 24px rgba(0, 0, 0, 0.1)',
            },
        },
    },
    plugins: [
        require('@tailwindcss/forms'),
        require('@tailwindcss/typography'),
    ],
}
