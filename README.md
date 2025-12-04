# Kokwa Island Website

A modern, responsive website for Kokwa Island in Baringo, Kenya. This world-facing website showcases the island's attractions, accommodations, and provides information for potential visitors.

## Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Built with React and styled with Tailwind CSS
- **Smooth Navigation**: Single-page application with smooth scrolling between sections
- **Comprehensive Sections**:
  - Hero section with stunning visuals
  - About section with island information
  - Attractions & Activities showcase
  - Accommodation options
  - Contact form and information
  - Footer with social media links

## Tech Stack

- **React**: Frontend framework
- **Vite**: Build tool and development server
- **Tailwind CSS**: Utility-first CSS framework

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd kokwa-island-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit: `http://localhost:5173`

### Build for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory, ready to be deployed to any static hosting service.

### Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

## Customization Guide

### Replacing Placeholder Content

The website currently uses placeholder content. Here's how to customize it:

#### 1. Update Text Content

Edit `/src/App.jsx` and replace:
- Island descriptions and information
- Contact details (phone, email)
- Accommodation descriptions
- Activity descriptions

#### 2. Add Real Images

Replace the gray placeholder boxes with actual images:

1. Add your images to the `/public` folder (e.g., `/public/images/`)
2. In `/src/App.jsx`, replace placeholder divs like:
```jsx
<div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
  <span className="text-gray-500 text-lg">[Island Image Placeholder]</span>
</div>
```

with:
```jsx
<img src="/images/your-image.jpg" alt="Description" className="h-96 rounded-lg object-cover w-full" />
```

#### 3. Update Contact Information

In the Contact section, update:
- Phone number: Search for `+254 XXX XXX XXX`
- Email: Search for `info@kokwaisland.com`
- Social media links in the footer

#### 4. Customize Colors

The website uses a blue and teal color scheme. To change colors:
- Primary color (blue): Search for `blue-600` and replace with your preferred Tailwind color
- Accent color (teal): Search for `teal-400` and replace

Or customize colors in `tailwind.config.js`:
```js
theme: {
  extend: {
    colors: {
      primary: '#your-color',
      secondary: '#your-color',
    }
  }
}
```

#### 5. Add Booking Functionality

The "Book Now" buttons currently don't do anything. You can:
- Link to a booking platform (e.g., Booking.com, Airbnb)
- Integrate with a booking system API
- Add a custom booking form

#### 6. Make Contact Form Functional

The contact form currently doesn't submit anywhere. Options:
- Use a service like Formspree, EmailJS, or Web3Forms
- Connect to your own backend API
- Use Netlify Forms or similar static form handlers

Example with Formspree:
```jsx
<form action="https://formspree.io/f/your-form-id" method="POST">
  {/* form fields */}
</form>
```

## Deployment

### Deploy to Netlify

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`

### Deploy to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Deploy to GitHub Pages

1. Install gh-pages: `npm install -D gh-pages`
2. Add to package.json:
```json
"scripts": {
  "deploy": "npm run build && gh-pages -d dist"
}
```
3. Run: `npm run deploy`

## Project Structure

```
kokwa-island-website/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable React components
│   │   ├── Navigation.jsx    # Fixed navigation bar with mobile menu
│   │   ├── Hero.jsx          # Hero section with call-to-action
│   │   ├── About.jsx         # About section with island info
│   │   ├── Attractions.jsx   # Activities and attractions cards
│   │   ├── Accommodation.jsx # Lodging options
│   │   ├── Contact.jsx       # Contact form and info
│   │   └── Footer.jsx        # Footer with links and social media
│   ├── App.jsx         # Main application component (imports all sections)
│   ├── App.css         # Additional styles
│   ├── index.css       # Tailwind imports
│   └── main.jsx        # Application entry point
├── index.html
├── package.json
├── tailwind.config.js  # Tailwind configuration
└── vite.config.js      # Vite configuration
```

## Component Architecture

The website is built using a modular component architecture:

- **Navigation**: Responsive navbar with smooth scrolling and mobile hamburger menu
- **Hero**: Full-screen hero section with background image and CTA button
- **About**: Two-column layout with image and island information
- **Attractions**: Grid of 6 attraction cards with images (uses reusable AttractionCard component)
- **Accommodation**: Grid of accommodation options (uses reusable AccommodationCard component)
- **Contact**: Two-column layout with contact form and information cards
- **Footer**: Three-column footer with branding, quick links, and social media

Each component is self-contained and can be easily modified or reused.

## SEO Improvements

To improve search engine visibility:

1. Update `index.html` meta tags:
```html
<title>Kokwa Island - Paradise in Lake Baringo, Kenya</title>
<meta name="description" content="Discover Kokwa Island, a pristine paradise in Lake Baringo, Kenya. Experience nature, culture, and adventure.">
<meta name="keywords" content="Kokwa Island, Lake Baringo, Kenya tourism, bird watching, eco-tourism">
```

2. Add Open Graph tags for social sharing
3. Consider using React Helmet for dynamic meta tags
4. Add a sitemap and robots.txt

## Future Enhancements

- Add image gallery with lightbox
- Integrate Google Maps for location
- Add language translations
- Implement online booking system
- Add blog/news section
- Create admin panel for content management
- Add testimonials/reviews section
- Integrate social media feeds

## License

This project is open source and available for use.

## Support

For questions or support, please contact info@kokwaisland.com
