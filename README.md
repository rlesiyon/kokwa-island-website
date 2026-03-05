# Kokwa Island Website

A modern, responsive single-page website for **Kokwa Island**, a scenic destination on Lake Baringo in Kenya's Rift Valley. The site showcases the island's attractions, accommodation options, and contact information for potential visitors.

---

## Tech Stack

| Layer | Tool |
|-------|------|
| UI framework | [React 19](https://react.dev) |
| Build tool | [Vite](https://vite.dev) |
| Styling | [Tailwind CSS 3](https://tailwindcss.com) |

---

## Quick Start

**Prerequisites:** Node.js ≥ 14 and npm.

```bash
# Install dependencies
npm install

# Start development server (http://localhost:5173)
npm run dev

# Lint the codebase
npm run lint

# Build for production (output → dist/)
npm run build

# Preview the production build locally
npm run preview
```

---

## Project Structure

```
kokwa-island-website/
├── public/                  # Static assets served as-is
├── src/
│   ├── components/
│   │   ├── Navigation.jsx   # Sticky navbar with mobile hamburger menu
│   │   ├── Hero.jsx         # Full-screen hero with call-to-action
│   │   ├── About.jsx        # Island overview and highlights
│   │   ├── Attractions.jsx  # Activities & attractions grid
│   │   ├── Accommodation.jsx # Lodging options grid
│   │   ├── Contact.jsx      # Contact form and information
│   │   └── Footer.jsx       # Footer with links and social media
│   ├── App.jsx              # Root component – composes all sections
│   ├── App.css              # Component-level styles
│   ├── index.css            # Tailwind base imports
│   └── main.jsx             # Application entry point
├── index.html               # HTML shell with SEO meta tags
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## Key Features

- **Responsive design** – works on desktop, tablet, and mobile
- **Single-page layout** with smooth scroll navigation
- **Modular components** – each page section is an independent, reusable component
- **SEO-ready** – `index.html` includes Open Graph and Twitter Card meta tags

---

## Deployment

The site builds to a static `dist/` folder and can be hosted anywhere:

| Platform | Notes |
|----------|-------|
| **Netlify** | Connect the repo; build command `npm run build`, publish dir `dist` |
| **Vercel** | Run `vercel` in the project root and follow the prompts |
| **GitHub Pages** | Add the `gh-pages` package and run `gh-pages -d dist` after building |

---

## License

This project is open source and available for use.

## Contact

For questions or support, contact [info@kokwaisland.com](mailto:info@kokwaisland.com).
