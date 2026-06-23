# The Red Booth Tavern (Demo Site)

A demo restaurant website built by [Grey Chair Digital](https://greychair.digital). Not a real business — used as a portfolio mock for neighborhood restaurant concepts.

**Live demo:** [red-booth-tavern-demo.vercel.app](https://red-booth-tavern-demo.vercel.app)  
**Repository:** [github.com/grey-chair-dev/red-booth-tavern-demo](https://github.com/grey-chair-dev/red-booth-tavern-demo)

## Features

- **Home Page**: Hero section, features, featured food items, customer reviews, events preview, and location/hours
- **Menu Page**: Full menu with categories (Brunch, Apps, Burgers, Mains, Drinks)
- **Events Page**: Weekly events including trivia, jazz nights, and game day brunch
- **Location Page**: Restaurant location and hours information
- **Contact Page**: Contact information and form
- **Order Page**: Online ordering interface
- **Mobile-Friendly**: Responsive design with floating call button on mobile devices

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/grey-chair-dev/red-booth-tavern-demo.git
   cd red-booth-tavern-demo
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
├── components/          # React components
│   ├── Logo.tsx         # SVG + wordmark logo
│   ├── Events.tsx
│   ├── FeaturedFood.tsx
│   ├── Features.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── LocationHours.tsx
│   ├── MobileFloatingCall.tsx
│   ├── Navbar.tsx
│   └── Reviews.tsx
├── public/              # Static assets
│   └── red-booth.png    # Logo mark
├── App.tsx              # Main app component with routing
├── site.ts              # Brand name, colors, and site config
├── Menu.tsx             # Menu page component
├── EventsPage.tsx       # Events page component
├── LocationPage.tsx     # Location page component
├── ContactPage.tsx      # Contact page component
├── OrderPage.tsx        # Order page component
├── constants.tsx        # Data constants (reviews, events, menu items)
├── types.ts             # TypeScript type definitions
└── vite.config.ts       # Vite configuration
```

## Development

The app uses hash-based routing for navigation between pages. The main pages are:
- Home (`/`)
- Menu (`/#menu`)
- Events (`/#events-page`)
- Location (`/#location-page`)
- Contact (`/#contact-page`)
- Order (`/#order`)

## License

Private project — All rights reserved. Demo site only; not affiliated with any real business.
