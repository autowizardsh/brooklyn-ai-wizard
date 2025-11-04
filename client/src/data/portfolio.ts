import { Users, TrendingUp, Clock, DollarSign } from "lucide-react";

export const projects = [
  {
    id: 1,
    title: "Elite Dental Practice",
    category: "Healthcare",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80",
    description: "AI receptionist handling 500+ patient calls monthly",
    overview: "Elite Dental needed to reduce administrative overhead while improving patient communication. Our AI receptionist solution handles appointment scheduling, insurance verification, and patient inquiries 24/7.",
    solution: "Implemented custom AI voice assistant integrated with their practice management software, automated appointment reminders via SMS, and built a patient portal for seamless communication.",
    results: [
      { icon: Clock, value: "85%", label: "Time Saved" },
      { icon: Users, value: "500+", label: "Calls/Month" },
      { icon: TrendingUp, value: "40%", label: "More Bookings" },
      { icon: DollarSign, value: "$8K", label: "Monthly Savings" }
    ],
    stack: ["OpenAI GPT-4", "Twilio", "Dentrix API", "React", "Node.js"],
    testimonial: "Brooklyn AI Wizard transformed our practice. We're saving 20 hours per week on phone calls alone.",
    client: "Dr. Sarah Chen, Elite Dental"
  },
  {
    id: 2,
    title: "Luxe Salon Booking",
    category: "Beauty & Wellness",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80",
    description: "Automated booking system increasing appointments by 60%",
    overview: "A high-end salon chain struggling with missed appointments and booking inefficiencies. They needed a smart scheduling system that could handle complex stylist availability and customer preferences.",
    solution: "Built an intelligent booking platform with SMS confirmations, automatic rescheduling suggestions, and waitlist management. Integrated with their existing POS system for seamless operations.",
    results: [
      { icon: TrendingUp, value: "60%", label: "More Bookings" },
      { icon: Clock, value: "92%", label: "Show-up Rate" },
      { icon: Users, value: "3,000+", label: "Active Clients" },
      { icon: DollarSign, value: "$15K", label: "Extra Revenue" }
    ],
    stack: ["Calendly API", "Stripe", "SendGrid", "Vue.js", "PostgreSQL"],
    testimonial: "Our no-show rate dropped from 25% to 8%. The ROI was immediate.",
    client: "Maria Rodriguez, Luxe Salon Owner"
  },
  {
    id: 3,
    title: "TechGear E-commerce",
    category: "E-commerce",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    description: "Email automation driving $50K in recovered cart revenue",
    overview: "An online electronics retailer losing revenue to cart abandonment. They needed sophisticated email automation to recover lost sales and increase customer lifetime value.",
    solution: "Designed a multi-stage abandoned cart email sequence with personalized product recommendations, implemented post-purchase automation for reviews and upsells, and built a customer segmentation system.",
    results: [
      { icon: DollarSign, value: "$50K", label: "Recovered Sales" },
      { icon: TrendingUp, value: "28%", label: "Open Rate" },
      { icon: Users, value: "12%", label: "Conversion Lift" },
      { icon: Clock, value: "100%", label: "Automated" }
    ],
    stack: ["Klaviyo", "Shopify", "Segment", "React", "Python"],
    testimonial: "The abandoned cart automation alone paid for itself in the first month.",
    client: "James Liu, TechGear Founder"
  },
  {
    id: 4,
    title: "Summit Real Estate",
    category: "Real Estate",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
    description: "CRM automation managing 1,000+ leads with zero manual data entry",
    overview: "A growing real estate agency drowning in lead management tasks. Agents were spending hours on data entry instead of closing deals.",
    solution: "Automated lead capture from multiple sources, built intelligent lead scoring and routing, implemented automated follow-up sequences, and created a unified dashboard for the entire sales team.",
    results: [
      { icon: Users, value: "1,000+", label: "Leads/Month" },
      { icon: Clock, value: "95%", label: "Time Saved" },
      { icon: TrendingUp, value: "3x", label: "Faster Follow-up" },
      { icon: DollarSign, value: "45%", label: "More Closings" }
    ],
    stack: ["HubSpot", "Zapier", "Zillow API", "TypeScript", "AWS Lambda"],
    testimonial: "Our agents can now focus on what they do best - selling homes.",
    client: "Robert Martinez, Summit Realty"
  }
];

export const caseStudyStats = [
  { value: "50+", label: "Projects Completed" },
  { value: "$2M+", label: "Revenue Generated" },
  { value: "10,000+", label: "Hours Automated" },
  { value: "98%", label: "Client Satisfaction" }
];
