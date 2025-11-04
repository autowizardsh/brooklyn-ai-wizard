# Brooklyn AI Wizard - Design Guidelines

## Design Approach
**Reference-Based Approach**: Modern tech/SaaS aesthetic drawing inspiration from Vercel, Linear, and Stripe - emphasizing futuristic automation with clean, elegant interfaces and strategic animations.

**Design Keywords**: Modern • Futuristic • Techy • Elegant • Clean • Animated

---

## Core Design Elements

### A. Typography
**Headings**: Poppins or Inter Tight
- Hero Headlines: text-5xl to text-7xl, font-bold
- Section Titles: text-3xl to text-4xl, font-semibold
- Card Titles: text-xl to text-2xl, font-semibold

**Body**: Inter or DM Sans
- Primary Text: text-base to text-lg, font-normal
- Supporting Text: text-sm, font-normal
- Captions: text-xs, font-medium

### B. Color Themes

**Light Mode**:
- Background: White with subtle gray (#F9FAFB, #F3F4F6)
- Text: Dark gray to black (#111827, #374151)
- Primary Accent: Electric blue (#0EA5E9) or Emerald (#10B981)
- Card Backgrounds: White with subtle shadows

**Dark Mode**:
- Background: Deep charcoal (#0F172A, #1E293B)
- Text: White to light gray (#F8FAFC, #CBD5E1)
- Primary Accent: Neon cyan (#06B6D4) or Violet (#8B5CF6)
- Card Backgrounds: Elevated dark (#1E293B, #334155) with glows

### C. Layout System
**Spacing Units**: Tailwind units of 4, 6, 8, 12, 16, 20, 24 (p-4, gap-8, py-12, etc.)

**Container Strategy**:
- Max-width: max-w-7xl for main content sections
- Section Padding: py-16 to py-24 on desktop, py-12 on mobile
- Grid Layouts: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 for services/portfolio cards

---

## Page-Specific Designs

### Home Page
**Hero Section**: 
- Full viewport height (min-h-screen) with animated gradient or particle background
- Large centered headline with gradient text effect
- Primary CTA button: "Book a Free Consultation" (prominent, glowing effect)
- Short demo graphic or animation showing automation in action below headline
- Use hero background image with overlay gradient for depth

**Services Preview**: 
- 3-column grid showcasing key automation services
- Each card with icon, title, brief description, and "Learn More" link
- Subtle hover animations (lift + glow effect)

**Additional Sections**:
- Trust/social proof section with client logos or testimonials
- Process/How It Works section (3-4 steps with icons and connectors)
- Final CTA section before footer with booking emphasis

### Services Page
**Layout**: 
- Detailed service cards in 2-column grid (stacks to 1 on mobile)
- Each card contains: Lucide icon, service title, detailed description, key features list, CTA
- Alternating card layouts (image left/right) for visual interest

**Services to Feature**:
1. AI Receptionist (Voice + Chat)
2. CRM Automation
3. Email & SMS Workflows
4. Dashboard + Analytics Setup
5. Website & Integration Services

### Portfolio/Case Studies
**Card Grid**: 
- Masonry or standard 3-column grid layout
- Project cards with featured image, title, brief description, and "View Details" CTA
- Hover effect reveals additional details

**Featured Projects**:
- Elite Dental Automation Example
- Salon AI Booking System
- E-commerce Marketing Automation

**Detail Pages**: 
- Large project hero image
- Overview section with problem/solution/results
- Technology stack used
- Visual results (metrics, screenshots)

### Pricing Page
**Layout**: 
- 3-column pricing cards (Starter, Premium, Elite)
- Center card (Premium) slightly elevated/highlighted
- Elegant toggle switch for Monthly/Yearly display at top
- Each card: Plan name, price, feature list with checkmarks, CTA button
- Feature comparison table below cards

### About Page
**Story Section**: 
- Split layout with text + image/graphic
- Mission statement prominently displayed
- Technology showcase with logo grid (OpenAI, Twilio, ElevenLabs, etc.)
- Team section (if applicable)
- Closing CTA for consultation

### Contact Page
**Two-Column Layout**:
- Left: Contact form (name, email, message fields) with validation states
- Right: Calendly embed placeholder, business contact info, social links
- Form uses clean input styling with focus states

---

## Component Library

### Navigation
- Sticky header with blur backdrop effect
- Logo left, navigation links center/right, dark/light toggle far right
- Mobile: Hamburger menu with smooth slide-in drawer

### Buttons
**Primary CTA**: 
- Rounded corners (rounded-lg), gradient or solid accent color
- Glow/shadow effect on hover
- px-6 py-3 sizing

**Secondary**: 
- Outlined style with border in accent color
- Transparent background, fills on hover

**Buttons on Images**: Blurred background (backdrop-blur-sm bg-white/20 dark:bg-black/20)

### Cards
- Rounded corners (rounded-xl)
- Border or subtle shadow
- Padding: p-6 to p-8
- Hover: Lift effect (translate-y) + enhanced shadow/glow

### Forms
- Input fields with border, rounded-md
- Focus states with accent color ring
- Labels above inputs (text-sm font-medium)
- Validation error states in red

### Icons
- Lucide React icons throughout
- Size: w-6 h-6 for standard, w-8 h-8 to w-12 h-12 for features
- Accent color for icons in dark mode, darker in light mode

---

## Animations

**Scroll Animations** (Framer Motion):
- Fade-in-up for section content on scroll
- Stagger children for card grids
- Viewport threshold: 0.1-0.2

**Interactive**:
- Smooth hover transitions (0.2s to 0.3s duration)
- Button scale on click (scale-95)
- Card lift on hover (hover:-translate-y-2)

**Theme Transitions**:
- Smooth color transitions between light/dark mode (transition-colors duration-300)

**Hero Background**:
- Animated gradient or particle system (subtle movement)

---

## Images

**Hero Image**: 
- Abstract tech/AI visualization or custom gradient background with geometric patterns
- Overlay gradient for text readability
- Full-width, positioned behind hero content

**Service/Feature Icons**: 
- Use Lucide React icons, no custom images needed

**Portfolio/Case Study Images**: 
- Project mockups or screenshots
- Consistent aspect ratio (16:9 or 4:3)
- Rounded corners matching card style

**About Page**: 
- Team photo or workspace image (if applicable)
- Technology logo grid (partner/tool logos)

---

## Footer
- Multi-column layout (Services, Company, Legal, Newsletter)
- Newsletter signup form with email input + submit
- Social media icons
- Dark/light mode toggle included
- Copyright and legal links at bottom