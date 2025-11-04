import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Bot,
  Database,
  Mail,
  BarChart3,
  Code,
  ArrowRight,
  Phone,
  MessageSquare,
  Clock,
  Users,
  Zap,
  Globe,
} from "lucide-react";

const services = [
  {
    icon: Bot,
    title: "AI Receptionist (Voice + Chat)",
    description: "Never miss a call or message again with our intelligent AI receptionist that handles customer inquiries 24/7.",
    features: [
      "Natural language processing",
      "Multi-language support",
      "Appointment scheduling",
      "Call routing & transfers",
      "SMS & email notifications",
    ],
    benefits: "Reduce overhead costs by 70% while improving customer satisfaction",
  },
  {
    icon: Database,
    title: "CRM Automation",
    description: "Streamline your customer relationship management with intelligent automation that works while you sleep.",
    features: [
      "Automated lead capture",
      "Contact enrichment",
      "Follow-up sequences",
      "Pipeline management",
      "Custom reporting",
    ],
    benefits: "Increase sales productivity by 40% with automated workflows",
  },
  {
    icon: Mail,
    title: "Email & SMS Workflows",
    description: "Create sophisticated marketing automation that delivers the right message at the perfect time.",
    features: [
      "Trigger-based campaigns",
      "Personalization engine",
      "A/B testing",
      "Drip campaigns",
      "Analytics & tracking",
    ],
    benefits: "Boost engagement rates by up to 3x with targeted messaging",
  },
  {
    icon: BarChart3,
    title: "Dashboard + Analytics Setup",
    description: "Get actionable insights with custom dashboards that turn your data into strategic decisions.",
    features: [
      "Real-time analytics",
      "Custom KPI tracking",
      "Visual reporting",
      "Data integration",
      "Automated alerts",
    ],
    benefits: "Make data-driven decisions with crystal-clear insights",
  },
  {
    icon: Code,
    title: "Website & Integration Services",
    description: "Build or enhance your digital presence with modern websites and seamless third-party integrations.",
    features: [
      "Custom web development",
      "API integrations",
      "Payment processing",
      "Booking systems",
      "E-commerce setup",
    ],
    benefits: "Create a seamless digital ecosystem for your business",
  },
  {
    icon: Globe,
    title: "Custom Automation Solutions",
    description: "Have a unique challenge? We build bespoke automation solutions tailored to your specific needs.",
    features: [
      "Process analysis",
      "Custom development",
      "Integration mapping",
      "Training & support",
      "Ongoing optimization",
    ],
    benefits: "Solve complex problems with tailored automation strategies",
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

export default function Services() {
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
              Automation Solutions That Scale
            </h1>
            <p className="text-xl text-muted-foreground">
              From AI receptionists to complete CRM automation, we deliver intelligent solutions
              that transform your business operations
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover-elevate transition-all duration-300" data-testid={`card-service-${index}`}>
                  <CardHeader>
                    <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <service.icon className="h-7 w-7 text-primary" />
                    </div>
                    <CardTitle className="text-2xl font-heading mb-2">{service.title}</CardTitle>
                    <CardDescription className="text-base">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h4 className="font-semibold mb-3">Key Features:</h4>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <Zap className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-4 border-t">
                      <p className="text-sm font-medium text-primary">{service.benefits}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-accent/30">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              How We Work
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our proven process ensures smooth implementation and maximum ROI
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { step: "01", title: "Discovery", description: "We analyze your needs and identify automation opportunities" },
              { step: "02", title: "Design", description: "Custom solution tailored to your specific workflow" },
              { step: "03", title: "Deploy", description: "Seamless implementation with minimal disruption" },
              { step: "04", title: "Optimize", description: "Continuous improvement and support" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl font-heading font-bold text-primary/20 mb-4">{item.step}</div>
                <h3 className="text-xl font-heading font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp}>
            <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
              <CardContent className="p-12 text-center">
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
                  Let's Build Your Automation Solution
                </h2>
                <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Schedule a free consultation to discuss how we can transform your business
                </p>
                <Button asChild size="lg" className="text-lg px-8 py-6" data-testid="button-services-cta">
                  <Link href="/contact">
                    Get Started Today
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
