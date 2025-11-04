import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Target, Users, Lightbulb, TrendingUp } from "lucide-react";
import { SiOpenai, SiTwilio, SiStripe, SiShopify, SiGoogle, SiMeta } from "react-icons/si";

const fadeInUp = {
  initial: { opacity: 0, y: 15 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.3 },
};

const values = [
  {
    icon: Target,
    title: "Results-Driven",
    description: "We measure success by the value we deliver to your business"
  },
  {
    icon: Users,
    title: "Client-Focused",
    description: "Your success is our priority, always"
  },
  {
    icon: Lightbulb,
    title: "Innovation First",
    description: "Leveraging cutting-edge AI for maximum impact"
  },
  {
    icon: TrendingUp,
    title: "Continuous Growth",
    description: "Constantly improving and optimizing your automation"
  }
];

const timeline = [
  {
    year: "2020",
    event: "Founded",
    description: "Started with a mission to make AI automation accessible"
  },
  {
    year: "2021",
    event: "100+ Clients",
    description: "Expanded services across multiple industries"
  },
  {
    year: "2023",
    event: "AI Revolution",
    description: "Integrated GPT-4 and advanced AI capabilities"
  },
  {
    year: "2024",
    event: "500+ Businesses",
    description: "Leading automation agency in the tri-state area"
  }
];

const technologies = [
  { icon: SiOpenai, name: "OpenAI" },
  { icon: SiGoogle, name: "Google AI" },
  { icon: SiTwilio, name: "Twilio" },
  { icon: SiStripe, name: "Stripe" },
  { icon: SiShopify, name: "Shopify" },
  { icon: SiMeta, name: "Meta" }
];

export default function About() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-accent/30 to-background">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            {...fadeInUp}
            className="max-w-3xl mx-auto text-center"
          >
            <Badge className="mb-4">
              About Us
            </Badge>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Automation Experts Since 2020
            </h1>
            <p className="text-base md:text-lg text-muted-foreground">
              We help businesses leverage AI to save time, cut costs, and scale operations
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div {...fadeInUp} className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Our Mission
              </h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                To empower businesses of all sizes with enterprise-grade AI automation. We believe that every company deserves access to cutting-edge technology that can transform their operations and drive growth.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                >
                  <Card className="hover-elevate transition-all duration-200">
                    <CardContent className="p-5">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <value.icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold mb-1.5">{value.title}</h3>
                          <p className="text-sm text-muted-foreground">{value.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-12 md:py-16 bg-accent/30">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            {...fadeInUp}
            className="text-center mb-10"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              Our Journey
            </h2>
            <p className="text-sm md:text-base text-muted-foreground">
              From local startup to automation leaders
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                >
                  <Card>
                    <CardContent className="p-5">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <span className="text-lg font-bold text-primary">{item.year}</span>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold mb-1.5">{item.event}</h3>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            {...fadeInUp}
            className="text-center mb-10"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              Powered by Leading Technologies
            </h2>
            <p className="text-sm md:text-base text-muted-foreground">
              We partner with the best to deliver exceptional results
            </p>
          </motion.div>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-6 max-w-4xl mx-auto">
            {technologies.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex flex-col items-center gap-2 text-center"
              >
                <div className="w-14 h-14 rounded-lg bg-card border flex items-center justify-center hover-elevate transition-all duration-200 hover:scale-110">
                  <tech.icon className="h-7 w-7 text-foreground" />
                </div>
                <span className="text-xs text-muted-foreground">{tech.name}</span>
              </motion.div>
            ))}
          </div>

          <motion.div
            {...fadeInUp}
            className="text-center mt-8"
          >
            <p className="text-sm text-muted-foreground">
              Plus dozens more integrations including HubSpot, Salesforce, Zapier, and more
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div {...fadeInUp}>
            <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
              <CardContent className="p-8 md:p-10 text-center">
                <h2 className="text-2xl md:text-3xl font-bold mb-3">
                  Let's Build Something Amazing Together
                </h2>
                <p className="text-sm md:text-base text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Join the hundreds of businesses that trust Brooklyn AI Wizard with their automation
                </p>
                <Button asChild size="lg" data-testid="button-about-cta">
                  <Link href="/contact">
                    Start Your Journey
                    <ArrowRight className="ml-2 h-4 w-4" />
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
