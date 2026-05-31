// Shared Tailwind (Play CDN) configuration.
// Loaded right after the CDN script on every page, so the theme lives in one place.
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
        sans: ['ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      },
      colors: {
        ink: { DEFAULT: '#1a1a1a', soft: '#404040', faint: '#737373' },
        paper: { DEFAULT: '#fbfaf7', raised: '#ffffff' },
        accent: { DEFAULT: '#2563eb', soft: '#dbeafe' },
      },
      maxWidth: { prose: '42rem' },
    },
  },
};
