import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";

const faqs = [
  {
    q: "Who can join Murukoro SACCO?",
    a: "Any Rwandan citizen residing in or connected to the Murukoro, Butare, Muko, and Rubanda District area can become a member. You must be at least 18 years old and willing to commit to regular savings.",
  },
  {
    q: "What documents do I need to become a member?",
    a: "You will need a valid National Identification Card, two recent passport-size photographs, a completed membership application form, and payment of the registration fee (RWF 5,000) plus initial share capital (RWF 20,000).",
  },
  {
    q: "How long does it take to process a membership application?",
    a: "Membership applications are typically processed within 3 to 5 working days after you submit all required documents and make the initial contribution.",
  },
  {
    q: "What types of savings accounts do you offer?",
    a: "We offer regular savings accounts (monthly contributions), fixed deposit accounts (locked for a set period at higher rates), and voluntary savings plans where you can deposit any amount at any time.",
  },
  {
    q: "When can I apply for a loan?",
    a: "You are eligible to apply for a loan after a minimum of 3 months of active membership and consistent savings history. Emergency loans may be approved after 1 month for genuine emergencies.",
  },
  {
    q: "What is the interest rate on loans?",
    a: "Interest rates vary by loan type: Agricultural Loans (1.5%/month), Business Loans (1.8%/month), School Fees Loans (1.0%/month), and Emergency Loans (2.0%/month). All rates are calculated on reducing balance.",
  },
  {
    q: "How much can I borrow?",
    a: "Loan amounts depend on the type: Agricultural (RWF 50,000–5,000,000), Business (RWF 100,000–10,000,000), School Fees (RWF 20,000–2,000,000), and Emergency (RWF 10,000–500,000). The amount also depends on your savings and repayment capacity.",
  },
  {
    q: "What collateral is required for loans?",
    a: "Smaller loans (under RWF 200,000) typically require two member guarantors. Larger loans may require physical collateral such as land title, vehicle logbook, or other acceptable assets. Our loans officer will advise you based on your application.",
  },
  {
    q: "How long does loan approval take?",
    a: "Standard loans are processed within 5-10 working days. Emergency loans are prioritised and processed within 24-48 hours after complete documentation is submitted.",
  },
  {
    q: "Can I repay my loan early?",
    a: "Yes! Early loan repayment is encouraged and there are no penalties for paying off your loan before the due date. Early repayment can also improve your credit score within the SACCO.",
  },
  {
    q: "What happens if I miss a loan repayment?",
    a: "We encourage members to communicate with us proactively. If you are experiencing repayment difficulties, contact our office immediately. Continuous default may result in penalties and affect your future borrowing eligibility.",
  },
  {
    q: "How do I withdraw my savings?",
    a: "Members can request savings withdrawals during office hours (Monday–Friday, 8 AM–5 PM; Saturday 9 AM–1 PM). Some savings products have notice periods or minimum balance requirements. Please bring your member passbook and ID.",
  },
  {
    q: "Do I earn interest on my savings?",
    a: "Yes. Regular savings accounts earn a competitive annual interest rate. Fixed deposit accounts offer higher rates. Interest is calculated and credited to your account at regular intervals.",
  },
  {
    q: "What is the social welfare benefit?",
    a: "Active members contribute to a social welfare fund. In the event of a member's death or immediate family member's death, funeral assistance is provided. Medical emergency support may also be available based on fund status.",
  },
  {
    q: "How can I check my account balance?",
    a: "You can check your balance by visiting our office with your member passbook. We also provide periodic printed statements. We are working towards digital account access via mobile phone.",
  },
  {
    q: "Can I have a joint savings account?",
    a: "Yes, joint accounts are available for couples and business partners. Both account holders must be full SACCO members and submit individual documentation.",
  },
];

export default function FAQs() {
  return (
    <div className="pt-[104px] md:pt-[88px]">
      <div className="page-header">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Frequently Asked Questions
          </h1>
          <div className="w-16 h-1 bg-gold mx-auto mb-4" />
          <p className="font-body text-white/80 text-lg">
            Answers to common questions about our services and membership
          </p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={faq.q}
                  value={`item-${i}`}
                  className="border border-border rounded-xl px-5 shadow-xs bg-white"
                  data-ocid={`faqs.item.${i + 1}`}
                >
                  <AccordionTrigger className="font-body font-semibold text-left py-5 hover:no-underline hover:text-primary">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="font-body text-muted-foreground pb-5 leading-relaxed">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>

          <div className="mt-12 bg-primary rounded-2xl p-8 text-center text-white">
            <h3 className="font-display text-2xl font-bold mb-3">
              Still Have Questions?
            </h3>
            <p className="font-body text-white/80 mb-6">
              Our friendly team is ready to help. Contact us directly.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/contact"
                className="btn-outline-white"
                data-ocid="faqs.primary_button"
              >
                Contact Us
              </Link>
              <a
                href="tel:0788801417"
                className="btn-outline-white"
                data-ocid="faqs.secondary_button"
              >
                Call Manager
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
