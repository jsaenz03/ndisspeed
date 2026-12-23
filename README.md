# Speed Care Services - React Vite Application

A pixel-perfect React conversion of the Speed Care Services NDIS provider website.

## Features

- 4 fully functional pages: Home, About, Services, Contact
- Pixel-perfect design matching original Stitch HTML
- Functional navigation with React Router
- Working contact form with validation
- Responsive design for all screen sizes
- Accessible focus states and keyboard navigation
- Smooth animations and hover effects

## Tech Stack

- React 18 + TypeScript
- Vite (build tool)
- React Router DOM (routing)
- Tailwind CSS (styling)
- Material Symbols (icons)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/       # Shared components (Header, Footer, Layout)
├── pages/           # Page components (Home, About, Services, Contact)
├── data/            # Mock data and content
├── App.tsx          # Main app with routing
├── main.tsx         # Entry point
└── index.css        # Global styles
```

## Pages

1. **Home** (`/`) - Hero, SPEED Values, Services preview, Mission/Vision, CTA
2. **About** (`/about`) - Hero, Story, Mission/Vision, Values, Team, CTA
3. **Services** (`/services`) - Hero, Services grid, NDIS Process, Categories, CTA
4. **Contact** (`/contact`) - Contact form, Location cards, FAQ accordion
