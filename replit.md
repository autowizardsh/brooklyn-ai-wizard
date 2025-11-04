# Brooklyn AI Wizard - Business Automation Website

## Overview
A modern, responsive business website for Brooklyn AI Wizard, an automation agency offering AI-driven business automation solutions. The site features a sleek design with dark/light theme support, smooth animations, and comprehensive content across multiple pages.

## Current State
- **Status**: Fully functional MVP with all core pages implemented
- **Last Updated**: November 4, 2025
- **Tech Stack**: React, TypeScript, Tailwind CSS, Shadcn UI, Framer Motion, Wouter, Express.js

## Recent Changes
- Implemented complete website with 8 pages (Home, Services, Portfolio, Pricing, About, Contact, Terms, Privacy)
- Added dark/light theme toggle using custom ThemeProvider
- Integrated Framer Motion for smooth scroll animations and transitions
- Implemented contact form with backend API validation
- Fixed DOM nesting issues with Link/Button components (partial - in progress)
- Added comprehensive data-testid attributes for testing

## Project Architecture

### Frontend Structure
- **Pages** (`client/src/pages/`):
  - `home.tsx` - Hero section with animated background, services preview, benefits, stats
  - `services.tsx` - Detailed automation services with feature cards
  - `portfolio.tsx` - Project showcase with modal details, case studies
  - `pricing.tsx` - Three-tier pricing with monthly/yearly toggle
  - `about.tsx` - Company story, values, timeline, technology stack
  - `contact.tsx` - Contact form with Calendly placeholder, business info
  - `terms.tsx` - Terms of Service
  - `privacy.tsx` - Privacy Policy
  - `not-found.tsx` - 404 error page

- **Components** (`client/src/components/`):
  - `navigation.tsx` - Sticky header with mobile menu
  - `footer.tsx` - Multi-column footer with newsletter signup
  - `theme-provider.tsx` - Dark/light mode context
  - `theme-toggle.tsx` - Theme switcher button
  - `ui/` - Shadcn UI components

### Backend Structure
- **API Routes** (`server/routes.ts`):
  - `POST /api/contact` - Handle contact form submissions with Zod validation
  - `GET /api/contact` - Retrieve all contact submissions (admin)

- **Storage** (`server/storage.ts`):
  - In-memory storage for contact submissions
  - Extensible interface for future data models

- **Schema** (`shared/schema.ts`):
  - Contact submission model with Zod validation
  - Type-safe data models shared between frontend/backend

## Design System

### Colors
- **Light Mode**: White background, subtle gray tones, electric blue accents (#0EA5E9)
- **Dark Mode**: Deep charcoal background (#0F172A), neon cyan accents (#06B6D4)

### Typography
- **Headings**: Poppins (via `font-heading` class)
- **Body**: Inter (via `font-sans` class)

### Animations
- Framer Motion fade-in-up animations on scroll
- Hover elevations using custom `hover-elevate` utility class
- Smooth theme transitions
- Animated gradient backgrounds

### Components
- All interactive elements use Shadcn UI components
- Consistent spacing (p-4, gap-8, py-12, etc.)
- Responsive grid layouts (mobile-first approach)
- Data-testid attributes on all interactive elements

## Key Features Implemented
1. ✅ Fully responsive design (mobile, tablet, desktop)
2. ✅ Dark/light theme toggle with smooth transitions
3. ✅ Animated hero sections with gradient backgrounds
4. ✅ Service cards with icons and descriptions
5. ✅ Portfolio with project cards and modal details
6. ✅ Pricing tiers with monthly/yearly toggle
7. ✅ Contact form with validation and API integration
8. ✅ Newsletter signup form (UI only)
9. ✅ Social media links
10. ✅ SEO-friendly meta tags
11. ✅ Legal pages (Terms, Privacy)
12. ✅ Comprehensive testing attributes

## Known Issues & TODOs
- **In Progress**: Fix remaining Link/Button nesting issues across all pages
  - Need to convert `<Link><Button/></Link>` to `<Button asChild><Link/></Button>`
  - Affects: home.tsx, services.tsx, portfolio.tsx, pricing.tsx, about.tsx, not-found.tsx
- **Future**: Implement actual Calendly integration on contact page
- **Future**: Add functional newsletter subscription backend
- **Future**: Add CMS integration for blog/portfolio content
- **Future**: Implement analytics (Vercel Analytics or Google Analytics)

## Environment
- Server runs on port 5000
- Frontend served via Vite with hot module replacement
- Backend uses Express.js with TypeScript

## User Preferences
- Modern, futuristic design aesthetic
- Clean layouts with ample white space
- Smooth, subtle animations
- Professional business tone
- Mobile-first responsive design

## Testing
All interactive elements have `data-testid` attributes for automated testing:
- Navigation links: `link-home`, `link-services`, etc.
- Buttons: `button-cta-nav`, `button-hero-cta`, etc.
- Cards: `card-project-{id}`, `card-service-{index}`, etc.
- Form inputs: `input-name`, `input-email`, `input-message`

## Deployment Notes
- Ready for Vercel deployment
- No database required (uses in-memory storage)
- Environment variables: SESSION_SECRET (already configured)
- Build command: `npm run build`
- Start command: `npm run dev`
