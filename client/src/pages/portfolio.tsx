import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ExternalLink, TrendingUp, Users, Clock, DollarSign } from "lucide-react";
import { useState } from "react";

const projects = [
  {
    id: "elite-dental",
    title: "Elite Dental Automation",
    category: "Healthcare",
    description: "Complete automation system for a growing dental practice",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80",
    tags: ["AI Receptionist", "CRM", "SMS Workflows"],
    results: [
      { icon: Users, label: "40% More Patients", value: "+40%" },
      { icon: Clock, label: "Save 20hrs/week", value: "20hrs" },
      { icon: DollarSign, label: "Revenue Growth", value: "+$150k" },
    ],
    overview: "Elite Dental was struggling with missed calls, manual appointment scheduling, and poor follow-up. We implemented a comprehensive automation solution.",
    solution: "AI receptionist for 24/7 call handling, automated appointment reminders, and CRM integration for seamless patient management.",
    stack: ["OpenAI GPT-4", "Twilio", "HubSpot CRM", "Calendly"],
  },
  {
    id: "salon-booking",
    title: "Salon AI Booking System",
    category: "Beauty & Wellness",
    description: "Smart booking and customer engagement platform",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80",
    tags: ["AI Chat", "Booking System", "Email Marketing"],
    results: [
      { icon: Users, label: "60% More Bookings", value: "+60%" },
      { icon: Clock, label: "Instant Response", value: "24/7" },
      { icon: TrendingUp, label: "Retention Rate", value: "85%" },
    ],
    overview: "A boutique salon needed to modernize their booking process and improve customer retention through better engagement.",
    solution: "AI-powered chatbot for instant booking, automated email campaigns for re-engagement, and loyalty program integration.",
    stack: ["Dialogflow", "Square API", "Mailchimp", "React"],
  },
  {
    id: "ecommerce-marketing",
    title: "E-commerce Marketing Automation",
    category: "Retail",
    description: "Advanced marketing automation for online store",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    tags: ["Email Workflows", "SMS", "Analytics"],
    results: [
      { icon: DollarSign, label: "Revenue Increase", value: "+180%" },
      { icon: TrendingUp, label: "Conversion Rate", value: "3.2x" },
      { icon: Users, label: "Cart Recovery", value: "45%" },
    ],
    overview: "An online retailer wanted to recover abandoned carts and increase customer lifetime value through targeted automation.",
    solution: "Multi-channel automation including cart abandonment sequences, post-purchase campaigns, and VIP customer nurturing.",
    stack: ["Klaviyo", "Shopify", "Segment", "Google Analytics"],
  },
  {
    id: "law-firm-crm",
    title: "Law Firm CRM & Intake",
    category: "Legal Services",
    description: "Streamlined client intake and case management",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80",
    tags: ["CRM", "Document Automation", "Client Portal"],
    results: [
      { icon: Users, label: "Client Intake", value: "+120%" },
      { icon: Clock, label: "Admin Time", value: "-15hrs" },
      { icon: DollarSign, label: "Cost Savings", value: "$80k/yr" },
    ],
    overview: "A growing law firm needed to scale their client intake process without hiring additional administrative staff.",
    solution: "Automated intake forms, document generation, client portal for case updates, and integrated CRM for matter management.",
    stack: ["Clio", "DocuSign", "Zapier", "PostgreSQL"],
  },
  {
    id: "restaurant-operations",
    title: "Restaurant Operations Suite",
    category: "Food & Beverage",
    description: "End-to-end automation for multi-location restaurant",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    tags: ["Reservations", "Inventory", "Marketing"],
    results: [
      { icon: Users, label: "Table Turnover", value: "+25%" },
      { icon: DollarSign, label: "Food Cost", value: "-12%" },
      { icon: TrendingUp, label: "Online Orders", value: "+200%" },
    ],
    overview: "A restaurant group wanted to optimize operations across three locations and improve online ordering.",
    solution: "Integrated reservation system, inventory management, and automated marketing for special events and promotions.",
    stack: ["OpenTable", "Toast POS", "ActiveCampaign", "Node.js"],
  },
  {
    id: "fitness-studio",
    title: "Fitness Studio Growth Engine",
    category: "Fitness",
    description: "Member acquisition and retention automation",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
    tags: ["Member Portal", "Class Booking", "Email & SMS"],
    results: [
      { icon: Users, label: "New Members", value: "+90%" },
      { icon: TrendingUp, label: "Retention", value: "92%" },
      { icon: DollarSign, label: "Monthly Revenue", value: "+$45k" },
    ],
    overview: "A boutique fitness studio wanted to grow memberships while maintaining their high-touch customer experience.",
    solution: "Automated onboarding, class booking reminders, achievement tracking, and personalized workout recommendations.",
    stack: ["Mindbody", "Twilio", "SendGrid", "React Native"],
  },
];

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const project = projects.find(p => p.id === selectedProject);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-b from-background to-accent/20">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
              Success Stories
            </h1>
            <p className="text-xl text-muted-foreground">
              See how we've helped businesses across industries achieve remarkable results with automation
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full overflow-hidden hover-elevate transition-all duration-300 group" data-testid={`card-project-${project.id}`}>
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <Badge variant="secondary">{project.category}</Badge>
                    </div>
                    <CardTitle className="text-xl font-heading">{project.title}</CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      {project.results.map((result, idx) => (
                        <div key={idx} className="text-center">
                          <div className="text-lg font-bold text-primary">{result.value}</div>
                          <div className="text-xs text-muted-foreground">{result.label}</div>
                        </div>
                      ))}
                    </div>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => setSelectedProject(project.id)}
                      data-testid={`button-view-${project.id}`}
                    >
                      View Case Study
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      {project && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-card border rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-video overflow-hidden rounded-t-lg">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <Badge variant="secondary" className="mb-3">{project.category}</Badge>
                  <h2 className="text-3xl font-heading font-bold mb-2">{project.title}</h2>
                  <p className="text-muted-foreground">{project.description}</p>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setSelectedProject(null)} data-testid="button-close-modal">
                  ✕
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-6 mb-8 p-6 bg-accent/20 rounded-lg">
                {project.results.map((result, idx) => (
                  <div key={idx} className="text-center">
                    <result.icon className="h-8 w-8 text-primary mx-auto mb-2" />
                    <div className="text-2xl font-bold text-primary mb-1">{result.value}</div>
                    <div className="text-sm text-muted-foreground">{result.label}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-heading font-semibold mb-3">Overview</h3>
                  <p className="text-muted-foreground">{project.overview}</p>
                </div>

                <div>
                  <h3 className="text-xl font-heading font-semibold mb-3">Solution</h3>
                  <p className="text-muted-foreground">{project.solution}</p>
                </div>

                <div>
                  <h3 className="text-xl font-heading font-semibold mb-3">Technology Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech, idx) => (
                      <Badge key={idx} variant="outline">{tech}</Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t">
                <Button asChild size="lg" className="w-full" data-testid="button-project-cta">
                  <Link href="/contact">
                    Start Your Success Story
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* CTA Section */}
      <section className="py-24 bg-accent/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
              <CardContent className="p-12 text-center">
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
                  Ready to Write Your Success Story?
                </h2>
                <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Let's discuss how automation can transform your business like it has for our clients
                </p>
                <Button asChild size="lg" className="text-lg px-8 py-6" data-testid="button-portfolio-cta">
                  <Link href="/contact">
                    Book Your Free Consultation
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
