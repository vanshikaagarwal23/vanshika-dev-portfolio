# Portfolio - React + Vite

A modern, premium SaaS-style portfolio website built with React and Vite, featuring a dark mode aesthetic with glassmorphic cards and smooth animations.

## Features

- **React 18** - Modern UI library with hooks
- **Vite** - Lightning-fast build tool and dev server
- **Tailwind CSS v4** - Utility-first CSS framework
- **Responsive Design** - Mobile-first approach with desktop enhancements
- **Smooth Animations** - Glassmorphic cards, gradient text, and hover effects
- **Zero Dependencies** - Only React and React DOM (no UI libraries or extra packages)

## Project Structure

```
src/
├── components/
│   └── portfolio/
│       ├── AboutSection.jsx
│       ├── CertificationsSection.jsx
│       ├── ContactSection.jsx
│       ├── ExperienceSection.jsx
│       ├── Footer.jsx
│       ├── HeroSection.jsx
│       ├── MobileNav.jsx
│       ├── ProjectCard.jsx
│       ├── ProjectsSection.jsx
│       ├── SectionHeader.jsx
│       ├── Sidebar.jsx
│       └── SkillPill.jsx
├── styles/
│   └── globals.css
├── App.jsx
└── main.jsx
```

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or pnpm

### Installation

1. Install dependencies:
```bash
npm install
# or
pnpm install
```

2. Start the development server:
```bash
npm run dev
# or
pnpm dev
```

The application will open automatically at `http://localhost:5173`

### Building for Production

```bash
npm run build
# or
pnpm build
```

The optimized build will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
# or
pnpm preview
```

## Key Conversion Changes from Next.js

### Removed Next.js Dependencies
- ✅ Removed `next` package
- ✅ Removed `next/link` - Now using standard `<a>` tags
- ✅ Removed `next/image` - Using standard `<img>` tags
- ✅ Removed `next/font` - Using system fonts with Tailwind
- ✅ Removed Vercel Analytics
- ✅ Removed all TypeScript (converted to plain JavaScript)

### File Structure Changes
- ✅ Moved from `app/` to `src/` folder
- ✅ Created `main.jsx` as React entry point
- ✅ Created `App.jsx` as root component
- ✅ All `.tsx` files converted to `.jsx`
- ✅ Created `vite.config.js` for Vite configuration
- ✅ Created `index.html` as HTML entry point

### Configuration Files
- ✅ `vite.config.js` - Vite build configuration
- ✅ `tailwind.config.js` - Tailwind CSS configuration
- ✅ `postcss.config.mjs` - PostCSS configuration

## Styling

The project uses Tailwind CSS v4 with custom design tokens defined in `src/styles/globals.css`:

- **Primary Colors**: Pink (#ec4899) and Purple (#a78bfa)
- **Base Colors**: Slate palette (950-700)
- **Custom Components**: Glass cards, gradient text, premium buttons

## Components

All portfolio components are modular and reusable:

- **HeroSection** - Main landing area with stats and CTA buttons
- **AboutSection** - Education and courses overview
- **SkillsSection** - Technical skills organized by category
- **ProjectsSection** - Featured project showcases
- **ExperienceSection** - Work experience timeline
- **CertificationsSection** - Achievement cards
- **ContactSection** - Contact information and social links
- **Footer** - Copyright and attribution

## Performance

- **Lightweight** - Only React and React DOM as dependencies
- **Fast Build** - Vite provides instant HMR (Hot Module Replacement)
- **Optimized CSS** - Tailwind only includes used styles
- **No Build Issues** - No complex configuration needed

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Author

Vanshika Agarwal - Full-Stack Developer
