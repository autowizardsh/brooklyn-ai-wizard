# Brooklyn AI Wizard - Business Automation Website

## Overview
A modern, responsive business website for Brooklyn AI Wizard, an automation agency offering AI-driven business automation solutions. The site features a sleek **black + orange color scheme** with dark/light theme support, fast smooth animations, and comprehensive content across multiple pages. All data is organized in easy-to-edit constant files for simple content management.

## Current State
- **Status**: ✅ Fully functional MVP with modern compact design
- **Last Updated**: November 12, 2025
- **Design**: Modern black + orange color scheme, compact UI, high content density
- **Tech Stack**: React, TypeScript, Tailwind CSS, Shadcn UI, Framer Motion, Wouter, Express.js

## Recent Changes (November 12, 2025)
- **EmailJS Integration**: Contact form now sends emails directly to autowizard01@gmail.com
  - Service ID: service_yj2wb6s
  - Template ID: template_nhq4kp9
  - Configured environment variables in Replit Secrets
- **Contact Page Updates**: Removed "Book a Call" and "Follow Us" sections
  - Contact info: autowizard01@gmail.com, +1 (347) 749-9169, 2215 Ave U Brooklyn NY 11229
  - Hours: Mon-Fri: 9AM - 6PM EST
- **Pricing Model Change**: Switched from monthly subscriptions to one-time packages
  - **Essential**: $2,000 - Basic website with AI chat agent and booking calendar (no support)
  - **Professional**: $3,500 - Advanced AI integration with admin panel + 15 days support (Most Popular)
  - **Enterprise**: $4,500 - Complete automation suite with CRM and marketing + 30 days support
  - Optional monthly maintenance plans available for ongoing support
- **Major Design Overhaul** (November 4, 2025): Replaced old cyan/blue theme with modern black + orange color scheme
  - Dark mode: Deep black (#0A0A0A) backgrounds with vibrant orange (#FF6B35) accents
  - Light mode: Clean white backgrounds with orange highlights
- **Compact Modern UI**: Reduced font sizes, smaller buttons, tighter spacing for increased content density
  - Hero headings: text-3xl to text-5xl (down from text-7xl)
  - Section padding: py-12 to py-16 (down from py-24)
  - Buttons: Default size (down from lg)
- **Data Organization**: Extracted all content into organized constants files
  - Services: `client/src/data/services.ts`
  - Portfolio: `client/src/data/portfolio.ts`
  - Pricing: `client/src/data/pricing.ts`
- **Enhanced Animations**: Faster transitions (0.3s), modern micro-interactions, smooth Framer Motion effects
- **Full E2E Testing**: Verified all pages, theme switching, and contact form functionality

## Project Architecture

### Frontend Structure
- **Pages** (`client/src/pages/`):
  - `home.tsx` - Hero section with animated background, services preview, benefits, stats
  - `services.tsx` - Detailed automation services with feature cards
  - `portfolio.tsx` - Project showcase with modal details, case studies
  - `pricing.tsx` - Three-tier one-time pricing packages with maintenance option
  - `about.tsx` - Company story, values, timeline, technology stack
  - `contact.tsx` - Contact form with EmailJS integration, business info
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
- **Primary**: Orange (#FF6B35) - vibrant, energetic, modern
- **Light Mode**: White background (#FFFFFF), subtle gray tones, orange accents
- **Dark Mode**: Deep black background (#0A0A0A), dark gray surfaces, vibrant orange accents

### Typography
- **Headings**: Poppins (via `font-heading` class)
- **Body**: Inter (via `font-sans` class)

### Animations
- **Fast & Smooth**: 0.3s transitions for modern feel
- Framer Motion fade-in-up animations on scroll
- Hover elevations using custom `hover-elevate` utility class (0.2s duration)
- Scale transforms on interactive elements
- Smooth theme transitions
- Animated gradient backgrounds in hero sections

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
6. ✅ One-time pricing packages with optional maintenance plans
7. ✅ Contact form with EmailJS integration
8. ✅ Newsletter signup form (UI only)
9. ✅ Social media links
10. ✅ SEO-friendly meta tags
11. ✅ Legal pages (Terms, Privacy)
12. ✅ Comprehensive testing attributes

## Content Management
All website content is now organized in easy-to-edit constants files:
- **Services** (`client/src/data/services.ts`): 6 automation services with icons, titles, descriptions, features
- **Portfolio** (`client/src/data/portfolio.ts`): 6 client projects with images, details, case studies, tech stacks
- **Pricing** (`client/src/data/pricing.ts`): 3 pricing tiers with features, prices, and highlights

To update content, simply edit these constant files - no database or backend changes needed.

## Future Enhancements
- **Calendly Integration**: Replace placeholder with actual booking widget on contact page
- **Newsletter Backend**: Add functional newsletter subscription with email service
- **Blog/CMS**: Add content management for blog posts and case studies
- **Analytics**: Implement Vercel Analytics or Google Analytics
- **Performance**: Add image optimization and lazy loading

## Environment
- Server runs on port 5000
- Frontend served via Vite with hot module replacement
- Backend uses Express.js with TypeScript

## User Preferences
- **Modern, sleek design**: Black + orange color scheme for contemporary feel
- **Compact UI**: High content density, smaller typography, efficient use of space
- **Fast animations**: Quick 0.3s transitions, modern micro-interactions
- **Easy content editing**: All data in constants files, no database needed
- **Professional business tone**: Clean, confident, tech-forward
- **Mobile-first responsive design**: Works perfectly on all devices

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
