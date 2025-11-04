import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, ArrowRight, Sparkles } from "lucide-react";
import { useState } from "react";

const plans = [
  {
    name: "Starter",
    price: { monthly: 499, yearly: 4990 },
    description: "Perfect for small businesses getting started with automation",
    features: [
      "AI Receptionist (up to 1,000 calls/mo)",
      "Basic CRM integration",
      "Email workflow automation",
      "24/7 customer support",
      "Monthly reporting",
      "Setup & training included",
    ],
    popular: false,
  },
  {
    name: "Premium",
    price: { monthly: 1299, yearly: 12990 },
    description: "For growing businesses ready to scale operations",
    features: [
      "AI Receptionist (up to 5,000 calls/mo)",
      "Advanced CRM automation",
      "Email & SMS workflows",
      "Custom integrations (2 included)",
      "Dashboard & analytics",
      "Priority support",
      "Weekly optimization calls",
      "Dedicated account manager",
    ],
    popular: true,
  },
  {
    name: "Elite",
    price: { monthly: 2999, yearly: 29990 },
    description: "Enterprise-grade automation for maximum growth",
    features: [
      "Unlimited AI Receptionist calls",
      "Full CRM automation suite",
      "Multi-channel workflows",
      "Unlimited custom integrations",
      "Advanced analytics & BI",
      "White-glove support",
      "Daily optimization",
      "Custom development hours",
      "API access",
      "SLA guarantee",
    ],
    popular: false,
  },
];

const allFeatures = [
  { category: "AI Receptionist", features: ["Call handling", "Appointment scheduling", "Call routing", "Multi-language", "Voice customization"], starter: true, premium: true, elite: true },
  { category: "CRM Automation", features: ["Contact management", "Lead tracking", "Pipeline automation", "Custom fields", "Advanced reporting"], starter: "Basic", premium: true, elite: true },
  { category: "Communication", features: ["Email workflows", "SMS campaigns", "Multi-channel", "Personalization", "A/B testing"], starter: "Email only", premium: true, elite: true },
  { category: "Integrations", features: ["Pre-built connectors", "Custom integrations", "API access", "Webhooks", "Data sync"], starter: "2", premium: "5", elite: "Unlimited" },
  { category: "Support", features: ["Response time", "Dedicated manager", "Strategy calls", "Custom development"], starter: "24hrs", premium: "4hrs", elite: "1hr" },
];

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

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
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Choose the perfect plan for your business. No hidden fees, cancel anytime.
            </p>

            {/* Billing Toggle */}
            <div className="inline-flex items-center gap-4 p-1 bg-accent rounded-lg">
              <button
                className={`px-6 py-2 rounded-md font-medium transition-colors ${
                  billingCycle === "monthly"
                    ? "bg-background shadow-sm"
                    : "text-muted-foreground"
                }`}
                onClick={() => setBillingCycle("monthly")}
                data-testid="button-billing-monthly"
              >
                Monthly
              </button>
              <button
                className={`px-6 py-2 rounded-md font-medium transition-colors ${
                  billingCycle === "yearly"
                    ? "bg-background shadow-sm"
                    : "text-muted-foreground"
                }`}
                onClick={() => setBillingCycle("yearly")}
                data-testid="button-billing-yearly"
              >
                Yearly
                <Badge className="ml-2 text-xs">Save 17%</Badge>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={plan.popular ? "md:-mt-4" : ""}
              >
                <Card
                  className={`h-full relative ${
                    plan.popular
                      ? "border-primary shadow-lg shadow-primary/20 bg-gradient-to-b from-primary/5 to-transparent"
                      : ""
                  }`}
                  data-testid={`card-pricing-${plan.name.toLowerCase()}`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <Badge className="px-4 py-1">
                        <Sparkles className="h-3 w-3 mr-1" />
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  <CardHeader className={plan.popular ? "pt-8" : ""}>
                    <CardTitle className="text-2xl font-heading">{plan.name}</CardTitle>
                    <CardDescription className="text-base">{plan.description}</CardDescription>
                    <div className="pt-6">
                      <div className="flex items-baseline gap-2">
                        <span className="text-5xl font-heading font-bold">
                          ${billingCycle === "monthly" ? plan.price.monthly : Math.floor(plan.price.yearly / 12)}
                        </span>
                        <span className="text-muted-foreground">/month</span>
                      </div>
                      {billingCycle === "yearly" && (
                        <p className="text-sm text-muted-foreground mt-2">
                          ${plan.price.yearly} billed annually
                        </p>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <Button
                      asChild
                      className="w-full"
                      variant={plan.popular ? "default" : "outline"}
                      size="lg"
                      data-testid={`button-plan-${plan.name.toLowerCase()}`}
                    >
                      <Link href="/contact">
                        Get Started
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <div className="space-y-3">
                      {plan.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="py-24 bg-accent/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Compare All Features
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              See exactly what's included in each plan
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-4 px-4 font-heading">Feature</th>
                  <th className="text-center py-4 px-4 font-heading">Starter</th>
                  <th className="text-center py-4 px-4 font-heading">Premium</th>
                  <th className="text-center py-4 px-4 font-heading">Elite</th>
                </tr>
              </thead>
              <tbody>
                {allFeatures.map((category, idx) => (
                  <tr key={idx} className="border-b hover:bg-accent/20 transition-colors">
                    <td className="py-4 px-4 font-medium">{category.category}</td>
                    <td className="text-center py-4 px-4">
                      {category.starter === true ? (
                        <Check className="h-5 w-5 text-primary mx-auto" />
                      ) : typeof category.starter === "string" ? (
                        <span className="text-sm text-muted-foreground">{category.starter}</span>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </td>
                    <td className="text-center py-4 px-4">
                      {category.premium === true ? (
                        <Check className="h-5 w-5 text-primary mx-auto" />
                      ) : typeof category.premium === "string" ? (
                        <span className="text-sm text-muted-foreground">{category.premium}</span>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </td>
                    <td className="text-center py-4 px-4">
                      {category.elite === true ? (
                        <Check className="h-5 w-5 text-primary mx-auto" />
                      ) : typeof category.elite === "string" ? (
                        <span className="text-sm text-muted-foreground">{category.elite}</span>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                q: "Can I change plans later?",
                a: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle.",
              },
              {
                q: "What happens if I exceed my plan limits?",
                a: "We'll notify you when you're approaching your limits. You can either upgrade to a higher plan or pay for overage at standard rates.",
              },
              {
                q: "Do you offer custom enterprise plans?",
                a: "Absolutely! Contact us to discuss your specific needs and we'll create a custom solution tailored to your requirements.",
              },
              {
                q: "Is there a setup fee?",
                a: "No setup fees! All plans include full setup and training to get you started successfully.",
              },
            ].map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl font-heading">{faq.q}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{faq.a}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-primary/10 to-primary/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Not Sure Which Plan is Right?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Schedule a free consultation and we'll help you choose the perfect solution
            </p>
            <Button asChild size="lg" className="text-lg px-8 py-6" data-testid="button-pricing-cta">
              <Link href="/contact">
                Talk to Our Team
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
