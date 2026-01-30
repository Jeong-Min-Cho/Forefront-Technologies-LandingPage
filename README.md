# Forefront Technologies Landing Page

A modern, high-performance landing page for Forefront Technologies - a leading provider of Enterprise Content Management (ECM) and Records Management solutions since 1998.

## Tech Stack

- **Framework**: [Astro](https://astro.build/) v5.1
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) v4.0
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: TypeScript

## Performance

Optimized for speed with Lighthouse scores:

| Category | Score |
|----------|-------|
| Performance | 95 |
| Accessibility | 93 |
| Best Practices | 100 |
| SEO | 100 |

Key optimizations:
- Lazy-loaded videos with static poster images
- Optimized favicon sizes (32x32, 48x48, 180x180)
- Preloaded fonts with `display=swap`
- Lazy-loaded images with proper dimensions

## Project Structure

```
src/
├── components/
│   ├── interactive/    # React interactive components
│   ├── layout/         # Header, Footer
│   ├── sections/       # Page sections (Hero, Solutions, etc.)
│   └── ui/             # Reusable UI components (Button, Card, Badge)
├── layouts/
│   └── BaseLayout.astro
├── pages/
│   ├── partners/       # 7 partner pages
│   ├── products/       # 18 product pages
│   ├── services/       # 5 service pages
│   ├── solutions/      # 10 solution pages
│   └── ...             # Core pages (home, about, contact, etc.)
├── styles/
│   └── global.css      # Global styles and animations
└── content/            # Content collections
```

## Pages (53 total)

### Core Pages
- Home (`/`)
- About (`/about`)
- Contact (`/contact`)
- Resources (`/resources`)
- 404 Error Page

### Partners
OpenText, DocuSign, Appian, EncomPaaS, DocStar, Mi-Corporation

### Products
Document management, electronic signatures, low-code platforms, enterprise capture, and information governance solutions

### Solutions
Case management, contract management, document archiving, engineering documents, human resources, and more

### Services
Documentum, DocuSign, DocStar, Appian consulting and implementation

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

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

### Development

The development server runs at `http://localhost:4321`

## Key Features

- **Modern Design**: Dark gradient heroes, glassmorphism effects, scroll animations
- **Responsive**: Mobile-first design with breakpoints for all screen sizes
- **SEO Optimized**: Proper meta tags, Open Graph, Twitter cards, canonical URLs
- **Accessible**: WCAG compliant with proper ARIA labels and semantic HTML
- **Fast**: Optimized assets, lazy loading, minimal JavaScript

## Technology Partners

- OpenText (Premier Partner since 2001)
- DocuSign (Certified Partner)
- Appian
- EncomPaaS
- DocStar
- Mi-Corporation

## License

MIT License - see [LICENSE](LICENSE) for details.

---

Built with Astro and Tailwind CSS
