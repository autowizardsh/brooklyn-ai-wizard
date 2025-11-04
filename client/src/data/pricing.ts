export const pricingPlans = [
  {
    name: "Starter",
    description: "Perfect for small businesses getting started with automation",
    price: {
      monthly: 499,
      yearly: 4990
    },
    popular: false,
    features: [
      "AI Receptionist (500 calls/month)",
      "Email automation (5,000 emails/month)",
      "CRM integration (1 platform)",
      "Basic analytics dashboard",
      "Email support",
      "Setup and training included"
    ]
  },
  {
    name: "Premium",
    description: "For growing businesses ready to scale operations",
    price: {
      monthly: 999,
      yearly: 9990
    },
    popular: true,
    features: [
      "AI Receptionist (2,000 calls/month)",
      "Email & SMS automation (20,000/month)",
      "CRM integration (3 platforms)",
      "Advanced analytics + reporting",
      "Priority support (24/7)",
      "Custom workflow automation",
      "Dedicated account manager",
      "Quarterly strategy reviews"
    ]
  },
  {
    name: "Elite",
    description: "Enterprise-grade automation for high-volume operations",
    price: {
      monthly: 1999,
      yearly: 19990
    },
    popular: false,
    features: [
      "Unlimited AI Receptionist calls",
      "Unlimited email & SMS",
      "Unlimited CRM integrations",
      "White-label solution",
      "Custom AI model training",
      "API access",
      "Dedicated development team",
      "SLA guarantee (99.9% uptime)",
      "Custom feature development"
    ]
  }
];

export const featureComparison = [
  {
    feature: "AI Call Handling",
    starter: "500/mo",
    premium: "2,000/mo",
    elite: "Unlimited"
  },
  {
    feature: "Email Automation",
    starter: "5,000/mo",
    premium: "20,000/mo",
    elite: "Unlimited"
  },
  {
    feature: "SMS Messages",
    starter: false,
    premium: "20,000/mo",
    elite: "Unlimited"
  },
  {
    feature: "CRM Integrations",
    starter: "1",
    premium: "3",
    elite: "Unlimited"
  },
  {
    feature: "Analytics Dashboard",
    starter: true,
    premium: true,
    elite: true
  },
  {
    feature: "Custom Workflows",
    starter: false,
    premium: true,
    elite: true
  },
  {
    feature: "White Label",
    starter: false,
    premium: false,
    elite: true
  },
  {
    feature: "API Access",
    starter: false,
    premium: false,
    elite: true
  },
  {
    feature: "Support",
    starter: "Email",
    premium: "24/7 Priority",
    elite: "Dedicated Team"
  }
];

export const pricingBenefits = [
  {
    title: "No Setup Fees",
    description: "Get started immediately with zero upfront costs"
  },
  {
    title: "Cancel Anytime",
    description: "Flexible monthly plans with no long-term commitment"
  },
  {
    title: "Scale As You Grow",
    description: "Upgrade or downgrade plans whenever your needs change"
  }
];
