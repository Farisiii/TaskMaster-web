/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          /* ===========================
             🧭 DEEP FOREST TEAL (Primary)
             Warna utama yang lebih berwibawa dan dalam.
          ============================*/
          teal: {
            50: '#F2F7F7',
            100: '#E1EDED',
            200: '#C2DADA',
            300: '#94BDBD',
            400: '#5E9696',
            500: '#1D4D4F', // Core Teal - Deep & Rich
            600: '#184244',
            700: '#123233',
            800: '#0C2122',
            900: '#071212',
            DEFAULT: '#1D4D4F',
          },

          /* ===========================
             ⚡️ NEON LIME (Accent)
             Aksen yang lebih "pop" untuk CTA dan Highlight.
          ============================*/
          lime: {
            50: '#F9FFF0',
            100: '#F1FFD6',
            200: '#E1FFAD',
            300: '#CBFF75',
            400: '#B4FF3D', // Core Lime - Vibrant & Modern
            500: '#9CE62E',
            600: '#7CB822',
            700: '#5D8A1A',
            DEFAULT: '#B4FF3D',
          },

          /* ===========================
             🧩 SOPHISTICATED NEUTRALS
             Warna pendukung untuk kebersihan UI.
          ============================*/
          background: {
            DEFAULT: '#F8FAFA', // Warm Off-White, bukan hijau pucat
          },
          surface: {
            DEFAULT: '#FFFFFF',
          },
          border: {
            DEFAULT: '#E8EDEE',
          },

          text: {
            primary: '#081717', // Hampir hitam tapi masih ada tone teal
            secondary: '#4A5E5E',
            muted: '#8CA1A1',
            inverse: '#FFFFFF',
          },

          state: {
            success: '#34D399',
            warning: '#FBBF24',
            info: '#3B82F6',
            danger: '#FF5C5C', // Red yang lebih berani
          },
        },
      },
    },
  },
  plugins: [],
}
