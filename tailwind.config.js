/** @type {import('tailwindcss').Config} */
export default {
  // Ensure Vite scans all your React component files
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // Injecting your custom portfolio palette
      colors: {
        // Tailwind prefers hyphens. Replace the hex code with your actual color!
        "sz-primary": "#0f172a",
      },
    },
  },
  plugins: [],
};
