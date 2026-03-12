// Shared Tailwind config for all pages (Tailwind CDN).
// Kept as plain JS file to avoid duplicating config in every HTML file.
window.tailwind = window.tailwind || {};
window.tailwind.config = {
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#003300",
          dark: "#333300",
          muted: "#999966",
          light: "#CCCC99",
          gray: "#CCCCCC",
        },
      },
    },
  },
};

