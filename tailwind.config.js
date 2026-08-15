/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // প্যারাগ্রাফ বা সাধারণ টেক্সটের জন্য (ডিফল্ট)
        sans: ['Inter', 'sans-serif'], 
        // হেডিংয়ের জন্য
        heading: ['Syne', 'sans-serif'], 
      }
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: ["black"],
  },
}