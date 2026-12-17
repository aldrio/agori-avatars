import defaultTheme from "tailwindcss/defaultTheme";
import scrollbarHidePlugin from "tailwind-scrollbar-hide";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./404.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f4f1ff",
          100: "#ebe6ff",
          200: "#d9d0ff",
          300: "#bdabff",
          400: "#9e7bff",
          500: "#8146ff",
          600: "#7321ff",
          700: "#6610f2",
          800: "#540ccb",
          900: "#470ca6",
          950: "#290471",
        },
      },
      screens: {
        desktop: "1024px",
      },
      fontFamily: {
        title: ["Lilita One", ...defaultTheme.fontFamily.sans],
      },
    },
  },
  plugins: [scrollbarHidePlugin],
};
