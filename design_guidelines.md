# Brooklyn AI Wizard - Modern Design System

## Color Palette

### Dark Mode (Primary)
- **Background**: Pure black (#000000) and dark gray (#0A0A0A)
- **Surface**: Dark charcoal (#121212, #1A1A1A)
- **Primary**: Vibrant orange (#FF6B35, #FF8C42)
- **Accent**: Deep orange (#FF4500, #FF6347)
- **Text**: Pure white (#FFFFFF), light gray (#E0E0E0), muted gray (#999999)
- **Border**: Subtle gray (#222222, #2A2A2A)

### Light Mode
- **Background**: Pure white (#FFFFFF), light gray (#F8F8F8)
- **Surface**: Off-white (#FAFAFA, #F5F5F5)
- **Primary**: Bright orange (#FF6B35, #FF5722)
- **Accent**: Dark orange (#E64A19)
- **Text**: Pure black (#000000), dark gray (#333333), muted gray (#666666)
- **Border**: Light gray (#E0E0E0, #D0D0D0)

## Typography

### Font Families
- **Headings**: Inter, system-ui, sans-serif (clean, modern)
- **Body**: Inter, system-ui, sans-serif (consistent throughout)
- **Monospace**: 'JetBrains Mono', monospace (for code/technical content)

### Font Scales (Reduced for Modern Look)
- **Hero**: text-4xl md:text-5xl (previously 5xl/7xl) - Smaller, sleeker
- **H1**: text-3xl md:text-4xl (previously 4xl/5xl)
- **H2**: text-2xl md:text-3xl (previously 3xl/4xl)
- **H3**: text-xl md:text-2xl (previously 2xl/3xl)
- **Body**: text-sm md:text-base (tighter, more content)
- **Small**: text-xs md:text-sm

### Font Weights
- **Bold**: font-bold (700) for headings
- **Semibold**: font-semibold (600) for subheadings
- **Medium**: font-medium (500) for emphasis
- **Normal**: font-normal (400) for body text

## Spacing & Layout

### Compact Spacing
- **Section Padding**: py-12 md:py-16 (previously py-24) - More content per screen
- **Container Padding**: px-4 md:px-6 (tighter margins)
- **Card Padding**: p-4 md:p-6 (previously p-6/p-8)
- **Gap**: gap-4 md:gap-6 (previously gap-6/gap-8)

### Content Density
- Reduce vertical spacing between elements
- Increase information per viewport
- Tighter line heights (leading-tight, leading-snug)
- More compact cards and sections

## Components

### Buttons
- **Size**: Smaller by default
  - Default: px-4 py-2 text-sm (previously px-6 py-3)
  - Large: px-6 py-2.5 text-base (previously px-8 py-6)
  - Small: px-3 py-1.5 text-xs
- **Border Radius**: rounded-md (sharp, modern)
- **Variants**:
  - Primary: bg-primary (orange) text-white
  - Secondary: bg-secondary (gray) text-foreground
  - Outline: border-2 border-primary text-primary hover:bg-primary/10

### Cards
- **Background**: Subtle contrast from page background
- **Border**: 1px solid border-color (very subtle)
- **Radius**: rounded-lg (8px)
- **Shadow**: Minimal or none (flat, modern aesthetic)
- **Padding**: p-4 md:p-6 (compact)

### Animations (Modern & Subtle)
- **Micro-interactions**: Scale on hover (scale-105), subtle shadows
- **Page transitions**: Smooth fade-ins, slide-ups (faster: 0.3s)
- **Parallax effects**: Subtle background movement on scroll
- **Hover states**: Quick transitions (150ms), scale transforms
- **Loading**: Skeleton screens, smooth spinners

## Modern Design Principles

### Visual Hierarchy
- Use size contrast sparingly (smaller differences)
- Rely on weight and color for hierarchy
- Tight spacing creates density and modernness
- Clean, minimal borders

### Content Strategy
- More information visible per screen
- Scannable content with clear headings
- Compact cards showing key metrics
- Dense but not cluttered

### Color Usage
- **Orange accent**: Use sparingly for CTAs, highlights, important elements
- **Black/White**: Primary content colors
- **Gray tones**: Support content, borders, subtle backgrounds
- **High contrast**: Ensure accessibility while maintaining modern look

### Motion Design
- **Purposeful**: Every animation should have meaning
- **Fast**: 150-300ms transitions (nothing slow)
- **Smooth**: Use ease-out, ease-in-out curves
- **Subtle**: Micro-interactions, not flashy effects
- **Performance**: GPU-accelerated transforms only

## Page-Specific Guidelines

### Homepage
- Compact hero (max-h-[70vh] instead of min-h-[90vh])
- Quick value proposition
- Dense stats section
- Compact service preview cards
- Multiple content sections in one scroll

### Services
- Grid layout with small, info-dense cards
- Quick-scan feature lists
- Compact process timeline
- Less whitespace, more content

### Portfolio
- Tight grid of project cards
- Compact modal overlays
- Quick-read case study format
- Dense metrics display

### Pricing
- Compact pricing cards
- Smaller feature lists with checkmarks
- Tight comparison table
- Clear, minimal design

### Contact
- Compact form layout
- Small input fields
- Inline labels
- Quick, efficient design

## Responsive Design
- Mobile-first with compact layouts
- Breakpoints: sm:640px, md:768px, lg:1024px, xl:1280px
- Stack vertically on mobile
- Maintain density on larger screens
- Never sacrifice usability for aesthetics
