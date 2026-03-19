import { Button } from "@/components/ui/button";
import { Download, FileText } from "lucide-react";
import { motion } from "motion/react";

const forms = [
  {
    title: "Membership Application Form",
    desc: "Complete this form to apply for SACCO membership. Required for all new members.",
    size: "PDF • 2 pages",
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Loan Application Form",
    desc: "Used for all loan types: agricultural, business, school fees, and emergency.",
    size: "PDF • 3 pages",
    color: "bg-green-50 text-green-600",
  },
  {
    title: "Savings Account Opening Form",
    desc: "Register a new savings account with Murukoro SACCO. Available to all members.",
    size: "PDF • 1 page",
    color: "bg-purple-50 text-purple-600",
  },
  {
    title: "Guarantor Form",
    desc: "Required for loan applications. To be completed by the loan guarantor.",
    size: "PDF • 1 page",
    color: "bg-orange-50 text-orange-600",
  },
  {
    title: "Share Certificate Application",
    desc: "Request your official SACCO share certificate after purchasing share capital.",
    size: "PDF • 1 page",
    color: "bg-pink-50 text-pink-600",
  },
  {
    title: "Loan Repayment Schedule Form",
    desc: "For restructuring or reviewing your existing loan repayment plan.",
    size: "PDF • 2 pages",
    color: "bg-teal-50 text-teal-600",
  },
  {
    title: "Withdrawal Request Form",
    desc: "Use this form to request savings withdrawals from your SACCO account.",
    size: "PDF • 1 page",
    color: "bg-yellow-50 text-yellow-600",
  },
  {
    title: "Social Welfare Claim Form",
    desc: "For claiming social welfare benefits in the event of death or medical emergency.",
    size: "PDF • 2 pages",
    color: "bg-red-50 text-red-600",
  },
];

export default function Downloads() {
  return (
    <div className="pt-[104px] md:pt-[88px]">
      <div className="page-header">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Downloads
          </h1>
          <div className="w-16 h-1 bg-gold mx-auto mb-4" />
          <p className="font-body text-white/80 text-lg">
            Official forms and documents for SACCO members and applicants
          </p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-muted rounded-2xl p-6 mb-10 flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <FileText size={20} className="text-primary" />
            </div>
            <div>
              <h3 className="font-display font-bold mb-1">About Our Forms</h3>
              <p className="font-body text-sm text-muted-foreground">
                All official forms are available for download in PDF format. You
                can print, complete, and submit them at our office. For
                assistance completing any form, our staff are happy to help
                during office hours.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {forms.map((form, i) => (
              <motion.div
                key={form.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="bg-white border border-border rounded-2xl p-6 shadow-card card-hover flex items-center gap-4"
                data-ocid={`downloads.item.${i + 1}`}
              >
                <div
                  className={`w-14 h-14 rounded-xl ${form.color} flex items-center justify-center shrink-0`}
                >
                  <FileText size={24} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-bold text-base leading-tight mb-1">
                    {form.title}
                  </h3>
                  <p className="font-body text-muted-foreground text-xs mb-2 leading-snug">
                    {form.desc}
                  </p>
                  <span className="font-body text-xs text-muted-foreground">
                    {form.size}
                  </span>
                </div>
                <Button
                  asChild
                  size="sm"
                  className="btn-navy shrink-0"
                  data-ocid="downloads.upload_button"
                >
                  <a href="#download" download>
                    <Download size={14} className="mr-1" />
                    Download
                  </a>
                </Button>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 bg-primary rounded-2xl p-8 text-center text-white">
            <h3 className="font-display text-2xl font-bold mb-3">
              Need Help with Forms?
            </h3>
            <p className="font-body text-white/80 mb-6">
              Visit our office or contact us and our staff will assist you.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="tel:0788801417"
                className="btn-outline-white"
                data-ocid="downloads.primary_button"
              >
                Call: 0788801417
              </a>
              <a
                href="mailto:murukorosacco@gmail.com"
                className="btn-outline-white"
                data-ocid="downloads.secondary_button"
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
