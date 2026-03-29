/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "secondary-container": "#e2e2e2",
        "outline-variant": "#c4c5d9",
        "primary-fixed": "#dde1ff",
        "background": "#f9f9fb",
        "on-secondary-fixed": "#1b1b1b",
        "error-container": "#ffdad6",
        "on-surface-variant": "#434656",
        "on-secondary-fixed-variant": "#474747",
        "surface-container-lowest": "#ffffff",
        "on-tertiary-fixed": "#380d00",
        "inverse-primary": "#b8c3ff",
        "surface-tint": "#104af0",
        "error": "#ba1a1a",
        "on-error-container": "#93000a",
        "secondary": "#5e5e5e",
        "on-surface": "#1a1c1d",
        "on-primary-fixed": "#001355",
        "primary": "#0040df",
        "tertiary-fixed": "#ffdbcf",
        "on-primary": "#ffffff",
        "on-primary-container": "#efefff",
        "secondary-fixed-dim": "#c6c6c6",
        "surface-container-high": "#e8e8ea",
        "on-secondary-container": "#646464",
        "surface-variant": "#e2e2e4",
        "on-tertiary": "#ffffff",
        "inverse-surface": "#2f3132",
        "primary-fixed-dim": "#b8c3ff",
        "surface-bright": "#f9f9fb",
        "surface-dim": "#d9dadc",
        "surface-container-low": "#f3f3f5",
        "on-tertiary-fixed-variant": "#812900",
        "on-secondary": "#ffffff",
        "tertiary-fixed-dim": "#ffb59b",
        "tertiary-container": "#c24100",
        "secondary-fixed": "#e2e2e2",
        "primary-container": "#2d5bff",
        "surface": "#f9f9fb",
        "on-background": "#1a1c1d",
        "on-tertiary-container": "#ffece6",
        "on-error": "#ffffff",
        "tertiary": "#993100",
        "on-primary-fixed-variant": "#0035bd",
        "surface-container-highest": "#e2e2e4",
        "inverse-on-surface": "#f0f0f2",
        "outline": "#747688",
        "surface-container": "#edeef0"
      },
      fontFamily: {
        "headline": ["Inter", "sans-serif"],
        "body": ["Inter", "sans-serif"],
        "label": ["Inter", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "1rem",
        "lg": "2rem",
        "xl": "3rem",
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
