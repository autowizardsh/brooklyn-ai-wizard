import { motion } from "framer-motion";

export default function Terms() {
  return (
    <div className="flex flex-col">
      <section className="py-24 bg-gradient-to-b from-background to-accent/20">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
              Terms of Service
            </h1>
            <p className="text-xl text-muted-foreground">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-4xl mx-auto prose prose-slate dark:prose-invert"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-8 text-muted-foreground">
              <section>
                <h2 className="text-2xl font-heading font-bold text-foreground mb-4">1. Agreement to Terms</h2>
                <p>
                  By accessing or using the Brooklyn AI Wizard services, you agree to be bound by these Terms of Service
                  and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited
                  from using or accessing our services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-foreground mb-4">2. Services Description</h2>
                <p>
                  Brooklyn AI Wizard provides automation solutions including but not limited to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>AI-powered receptionist services (voice and chat)</li>
                  <li>Customer Relationship Management (CRM) automation</li>
                  <li>Email and SMS workflow automation</li>
                  <li>Dashboard and analytics setup</li>
                  <li>Website development and integration services</li>
                  <li>Custom automation solutions</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-foreground mb-4">3. Account Terms</h2>
                <p>
                  When you create an account with us, you must provide accurate, complete, and current information.
                  Failure to do so constitutes a breach of the Terms, which may result in immediate termination of
                  your account on our Service.
                </p>
                <p className="mt-4">
                  You are responsible for safeguarding the password that you use to access the Service and for any
                  activities or actions under your password.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-foreground mb-4">4. Payment Terms</h2>
                <p>
                  All fees are quoted in U.S. Dollars and are non-refundable except as expressly stated in these Terms.
                  You agree to pay all fees associated with your subscription plan on the billing frequency you selected.
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>Monthly plans are billed on the same day each month</li>
                  <li>Annual plans are billed once per year on the anniversary of your subscription</li>
                  <li>Price changes will be communicated 30 days in advance</li>
                  <li>Failed payments may result in service suspension</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-foreground mb-4">5. Cancellation and Refunds</h2>
                <p>
                  You may cancel your subscription at any time. Upon cancellation, your service will continue until
                  the end of your current billing period. We do not provide refunds for partial months or years.
                </p>
                <p className="mt-4">
                  For annual subscriptions, if you cancel within the first 30 days, you may be eligible for a prorated
                  refund, minus a setup fee and any usage charges.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-foreground mb-4">6. Service Level Agreement</h2>
                <p>
                  We strive to maintain 99.9% uptime for our services. In the event of service disruptions:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>Planned maintenance will be announced 48 hours in advance</li>
                  <li>Emergency maintenance may occur with shorter notice</li>
                  <li>Service credits may be available for extended outages</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-foreground mb-4">7. Intellectual Property</h2>
                <p>
                  The Service and its original content, features, and functionality are and will remain the exclusive
                  property of Brooklyn AI Wizard and its licensors. Our trademarks and trade dress may not be used
                  in connection with any product or service without our prior written consent.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-foreground mb-4">8. Limitation of Liability</h2>
                <p>
                  In no event shall Brooklyn AI Wizard, nor its directors, employees, partners, agents, suppliers,
                  or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages,
                  including without limitation, loss of profits, data, use, goodwill, or other intangible losses,
                  resulting from your access to or use of or inability to access or use the Service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-foreground mb-4">9. Changes to Terms</h2>
                <p>
                  We reserve the right to modify or replace these Terms at any time. If a revision is material,
                  we will provide at least 30 days' notice prior to any new terms taking effect. What constitutes
                  a material change will be determined at our sole discretion.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-foreground mb-4">10. Contact Information</h2>
                <p>
                  If you have any questions about these Terms, please contact us at:
                </p>
                <p className="mt-4">
                  Brooklyn AI Wizard<br />
                  Email: legal@brooklynaiwizard.com<br />
                  Phone: +1 (555) 123-4567
                </p>
              </section>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
