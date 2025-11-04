import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles, Target, Users, Zap } from "lucide-react";
import { SiOpenai, SiTwilio, SiStripe, SiGoogle, SiMeta } from "react-icons/si";

const values = [
  {
    icon: Target,
    title: "Results-Driven",
    description: "We measure success by your ROI, not vanity metrics",
  },
  {
    icon: Users,
    title: "Client-First",
    description: "Your success is our success. We're in this together",
  },
  {
    icon: Zap,
    title: "Innovation",
    description: "Always exploring cutting-edge solutions to stay ahead",
  },
];

const technologies = [
  { name: "OpenAI", icon: SiOpenai, description: "GPT-4 for intelligent automation" },
  { name: "Twilio", icon: SiTwilio, description: "Voice & SMS communications" },
  { name: "Stripe", icon: SiStripe, description: "Payment processing" },
  { name: "Google Cloud", icon: SiGoogle, description: "Infrastructure & AI" },
  { name: "Meta", icon: SiMeta, description: "Social media integration" },
];

const timeline = [
  { year: "2020", event: "Founded", description: "Started helping local Brooklyn businesses" },
  { year: "2021", event: "50 Clients", description: "Expanded to multi-industry automation" },
  { year: "2022", event: "AI Integration", description: "Pioneered GPT integration for business automation" },
  { year: "2023", event: "500+ Businesses", description: "Processing millions of automated interactions" },
  { year: "2024", event: "Enterprise", description: "Launched enterprise-grade solutions" },
];

export default function About() {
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
            <div className="inline-flex items-center gap-2 mb-6">
              <Sparkles className="h-8 w-8 text-primary" />
              <h1 className="text-5xl md:text-6xl font-heading font-bold">
                About Brooklyn AI Wizard
              </h1>
            </div>
            <p className="text-xl text-muted-foreground">
              We're on a mission to make enterprise-grade automation accessible to businesses of all sizes
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-heading font-bold mb-8 text-center">Our Story</h2>
              <div className="space-y-6 text-lg text-muted-foreground">
                <p>
                  Brooklyn AI Wizard was born from a simple observation: small and medium-sized businesses
                  were being left behind in the automation revolution. While enterprise companies had
                  dedicated teams building custom solutions, smaller businesses struggled with expensive,
                  one-size-fits-all software that didn't meet their needs.
                </p>
                <p>
                  We set out to change that. Founded in Brooklyn in 2020, we've helped over 500 businesses
                  automate their operations, save countless hours, and dramatically improve their customer
                  experience. From dental offices to law firms, restaurants to fitness studios, we've proven
                  that intelligent automation isn't just for the Fortune 500.
                </p>
                <p>
                  Today, we're proud to be at the forefront of the AI automation revolution, using
                  cutting-edge technologies like GPT-4, voice AI, and advanced CRM integrations to deliver
                  solutions that would have seemed like science fiction just a few years ago.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-accent/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full text-center hover-elevate transition-all duration-300">
                  <CardContent className="pt-8">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <value.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-heading font-semibold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From local startup to automation leaders
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-6 items-start"
                >
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-2xl font-heading font-bold text-primary">{item.year}</span>
                    </div>
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="text-2xl font-heading font-semibold mb-2">{item.event}</h3>
                    <p className="text-muted-foreground text-lg">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-24 bg-accent/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Powered by Leading Technologies
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We partner with the best to deliver exceptional results
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 max-w-5xl mx-auto">
            {technologies.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="h-full text-center hover-elevate transition-all duration-300 group">
                  <CardContent className="pt-8">
                    <tech.icon className="h-12 w-12 mx-auto mb-4 text-foreground group-hover:text-primary transition-colors" />
                    <h3 className="font-semibold mb-2">{tech.name}</h3>
                    <p className="text-xs text-muted-foreground">{tech.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-muted-foreground mb-6">
              Plus dozens more integrations including HubSpot, Salesforce, Zapier, and more
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
              <CardContent className="p-12 text-center">
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
                  Let's Build Something Amazing Together
                </h2>
                <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Join the hundreds of businesses that trust Brooklyn AI Wizard with their automation
                </p>
                <Button asChild size="lg" className="text-lg px-8 py-6" data-testid="button-about-cta">
                  <Link href="/contact">
                    Start Your Journey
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
