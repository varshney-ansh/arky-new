// tailwind.config.js

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    // Only scan board-related components for Tailwind classes
    './src/clientComponents/BoardPage/**/*.{js,ts,jsx,tsx}',
    './src/components/whiteboard/**/*.{js,ts,jsx,tsx}',
    // Add specific paths for board components only
  ],
  
  // Disable global CSS reset to prevent conflicts
  corePlugins: {
    preflight: false,
  },
  
  theme: {
    extend: {},
  },
  plugins: [],
}