import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "on-tertiary-fixed": "#00174b",
        "inverse-on-surface": "#eff1f3",
        "inverse-primary": "#c0c6db",
        "primary-container": "#151b2b",
        "secondary-fixed-dim": "#f9bd22",
        "surface-container-low": "#f2f4f6",
        "on-primary-fixed-variant": "#404758",
        "secondary-container": "#ffc329",
        "primary": "#000000",
        "tertiary": "#000000",
        "error-container": "#ffdad6",
        "on-primary-fixed": "#151b2b",
        "on-error": "#ffffff",
        "tertiary-container": "#00174b",
        "surface-bright": "#f7f9fb",
        "outline-variant": "#c6c6cd",
        "background": "#f7f9fb",
        "surface": "#f7f9fb",
        "on-secondary-fixed-variant": "#5c4300",
        "tertiary-fixed-dim": "#b4c5ff",
        "on-secondary-fixed": "#261a00",
        "secondary-fixed": "#ffdf9f",
        "inverse-surface": "#2d3133",
        "surface-container-highest": "#e0e3e5",
        "on-tertiary-fixed-variant": "#003ea8",
        "primary-fixed-dim": "#c0c6db",
        "on-surface": "#191c1e",
        "on-secondary": "#ffffff",
        "primary-fixed": "#dce2f8",
        "tertiary-fixed": "#dbe1ff",
        "on-primary-container": "#7d8497",
        "surface-tint": "#575e70",
        "surface-container": "#eceef0",
        "surface-container-high": "#e6e8ea",
        "on-tertiary-container": "#497cff",
        "on-background": "#191c1e",
        "surface-dim": "#d8dadc",
        "on-tertiary": "#ffffff",
        "surface-variant": "#e0e3e5",
        "on-secondary-container": "#6f5100",
        "error": "#ba1a1a",
        "on-error-container": "#93000a",
        "surface-container-lowest": "#ffffff",
        "on-primary": "#ffffff",
        "on-surface-variant": "#45464c",
        "secondary": "#795900",
        "outline": "#76777d"
      },
      fontFamily: {
        "headline": ["var(--font-plus-jakarta-sans)"],
        "body": ["var(--font-plus-jakarta-sans)"],
        "label": ["var(--font-plus-jakarta-sans)"]
      },
      borderRadius: {
        "DEFAULT": "1rem",
        "lg": "2rem",
        "xl": "3rem",
        "full": "9999px"
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ],
};
export default config;