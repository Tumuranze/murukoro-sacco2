import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertCircle,
  Briefcase,
  CheckCircle,
  GraduationCap,
  Loader2,
  Sprout,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { LoanType } from "../backend";
import { useActor } from "../hooks/useActor";

const loans = [
  {
    icon: Sprout,
    title: "Agricultural Loan",
    img: "/assets/generated/agriculture-loans.dim_700x450.jpg",
    rate: "1.5% / month",
    max: "RWF 5,000,000",
    min: "RWF 50,000",
    period: "Up to 36 months",
    badge: "bg-green-100 text-green-800",
    iconBg: "bg-green-100 text-green-700",
    benefits: [
      "Purchase seeds, fertiliser & tools",
      "Finance livestock acquisition",
      "Irrigation infrastructure",
      "Seasonal crop financing",
      "Land preparation costs",
    ],
  },
  {
    icon: Briefcase,
    title: "Business Loan",
    img: "/assets/generated/business-loans.dim_700x450.jpg",
    rate: "1.8% / month",
    max: "RWF 10,000,000",
    min: "RWF 100,000",
    period: "Up to 24 months",
    badge: "bg-blue-100 text-blue-800",
    iconBg: "bg-blue-100 text-blue-700",
    benefits: [
      "Stock and inventory purchase",
      "Equipment & machinery",
      "Business expansion capital",
      "Working capital needs",
      "Market stall or shop setup",
    ],
  },
  {
    icon: GraduationCap,
    title: "School Fees Loan",
    img: "/assets/generated/school-loans.dim_700x450.jpg",
    rate: "1.0% / month",
    max: "RWF 2,000,000",
    min: "RWF 20,000",
    period: "Up to 12 months",
    badge: "bg-purple-100 text-purple-800",
    iconBg: "bg-purple-100 text-purple-700",
    benefits: [
      "Primary school tuition fees",
      "Secondary school fees",
      "University & college fees",
      "Boarding & accommodation",
      "Books, uniforms & stationery",
    ],
  },
  {
    icon: AlertCircle,
    title: "Emergency Loan",
    img: "/assets/generated/about-community.dim_800x500.jpg",
    rate: "2.0% / month",
    max: "RWF 500,000",
    min: "RWF 10,000",
    period: "Up to 6 months",
    badge: "bg-orange-100 text-orange-800",
    iconBg: "bg-orange-100 text-orange-700",
    benefits: [
      "Medical emergency costs",
      "Funeral expenses",
      "Urgent home repairs",
      "Fast disbursement (24–48 hrs)",
      "Minimal documentation",
    ],
  },
];

const loanTypeMap: Record<string, LoanType> = {
  agricultural: LoanType.agricultural,
  business: LoanType.business,
  schoolFees: LoanType.schoolFees,
  emergency: LoanType.emergency,
};

export default function Loans() {
  const { actor } = useActor();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    loanType: "",
    amount: "",
    purpose: "",
    employment: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor || !form.loanType) return;
    setLoading(true);
    try {
      await actor.applyLoan(
        form.fullName,
        form.email,
        form.phone,
        loanTypeMap[form.loanType],
        BigInt(Number.parseInt(form.amount.replace(/[^0-9]/g, "") || "0")),
        form.purpose,
        form.employment,
      );
      setSuccess(true);
      toast.success("Loan application submitted! We will contact you shortly.");
      setForm({
        fullName: "",
        email: "",
        phone: "",
        loanType: "",
        amount: "",
        purpose: "",
        employment: "",
      });
    } catch {
      toast.error("Failed to submit application. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-[104px] md:pt-[88px]">
      <div className="page-header">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Our Loan Products
          </h1>
          <div className="w-16 h-1 bg-gold mx-auto mb-4" />
          <p className="font-body text-white/80 text-lg">
            Flexible, affordable credit for every need in your community
          </p>
        </div>
      </div>

      {/* Loan Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {loans.map((loan, i) => (
              <motion.div
                key={loan.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white border border-border rounded-2xl overflow-hidden shadow-card card-hover"
                data-ocid={`loans.item.${i + 1}`}
              >
                <div className="relative h-52">
                  <img
                    src={loan.img}
                    alt={loan.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${loan.badge}`}
                    >
                      {loan.rate}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`w-10 h-10 rounded-lg ${loan.iconBg} flex items-center justify-center`}
                    >
                      <loan.icon size={20} />
                    </div>
                    <h3 className="font-display text-2xl font-bold">
                      {loan.title}
                    </h3>
                  </div>
                  <div className="grid grid-cols-3 gap-3 mb-5 bg-muted rounded-lg p-3">
                    <div className="text-center">
                      <div className="font-body text-xs text-muted-foreground">
                        Min Amount
                      </div>
                      <div className="font-display font-semibold text-sm text-primary">
                        {loan.min}
                      </div>
                    </div>
                    <div className="text-center border-x border-border">
                      <div className="font-body text-xs text-muted-foreground">
                        Max Amount
                      </div>
                      <div className="font-display font-semibold text-sm text-primary">
                        {loan.max}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="font-body text-xs text-muted-foreground">
                        Term
                      </div>
                      <div className="font-display font-semibold text-sm text-primary">
                        {loan.period}
                      </div>
                    </div>
                  </div>
                  <h4 className="font-body font-semibold text-sm text-foreground mb-3">
                    What you can use it for:
                  </h4>
                  <ul className="space-y-1.5">
                    {loan.benefits.map((b) => (
                      <li
                        key={b}
                        className="flex items-center gap-2 text-sm font-body text-muted-foreground"
                      >
                        <CheckCircle
                          size={14}
                          className="text-primary shrink-0"
                        />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-16 bg-muted">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="section-title mb-3">Loan Requirements</h2>
            <div className="w-16 h-1 bg-gold mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              "Active SACCO membership (minimum 3 months)",
              "Valid National Identification Card",
              "Recent passport-size photographs",
              "Proof of income or economic activity",
              "Loan guarantors (fellow SACCO members)",
              "Completed loan application form",
              "Regular savings history",
              "Acceptable collateral (for larger loans)",
            ].map((req, i) => (
              <div
                key={req}
                className="flex items-center gap-3 bg-white rounded-lg p-4 shadow-xs"
              >
                <div className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {i + 1}
                </div>
                <span className="font-body text-sm">{req}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-16 bg-white" id="apply">
        <div className="max-w-2xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="section-title mb-3">Apply for a Loan</h2>
            <div className="w-16 h-1 bg-gold mx-auto mb-4" />
            <p className="section-subtitle">
              Fill the form below and our team will review your application.
            </p>
          </div>

          {success ? (
            <div
              className="text-center py-12 bg-green-50 rounded-2xl border border-green-200"
              data-ocid="loans.success_state"
            >
              <CheckCircle size={48} className="text-green-600 mx-auto mb-4" />
              <h3 className="font-display text-2xl font-bold text-green-800 mb-2">
                Application Submitted!
              </h3>
              <p className="font-body text-green-700">
                Our team will contact you within 2 business days.
              </p>
              <button
                type="button"
                className="mt-6 btn-navy"
                onClick={() => setSuccess(false)}
                data-ocid="loans.secondary_button"
              >
                Apply Again
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-5 bg-white border border-border rounded-2xl p-8 shadow-card"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="ln-name" className="font-body">
                    Full Name *
                  </Label>
                  <Input
                    id="ln-name"
                    required
                    value={form.fullName}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, fullName: e.target.value }))
                    }
                    placeholder="Jean Paul Hakizimana"
                    data-ocid="loans.input"
                  />
                </div>
                <div>
                  <Label htmlFor="ln-email" className="font-body">
                    Email Address *
                  </Label>
                  <Input
                    id="ln-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, email: e.target.value }))
                    }
                    placeholder="your@email.com"
                    data-ocid="loans.input"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="ln-phone" className="font-body">
                    Phone Number *
                  </Label>
                  <Input
                    id="ln-phone"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, phone: e.target.value }))
                    }
                    placeholder="0788000000"
                    data-ocid="loans.input"
                  />
                </div>
                <div>
                  <Label className="font-body">Loan Type *</Label>
                  <Select
                    value={form.loanType}
                    onValueChange={(v) =>
                      setForm((p) => ({ ...p, loanType: v }))
                    }
                    required
                  >
                    <SelectTrigger data-ocid="loans.select">
                      <SelectValue placeholder="Select loan type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="agricultural">
                        Agricultural Loan
                      </SelectItem>
                      <SelectItem value="business">Business Loan</SelectItem>
                      <SelectItem value="schoolFees">
                        School Fees Loan
                      </SelectItem>
                      <SelectItem value="emergency">Emergency Loan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="ln-amount" className="font-body">
                    Amount Requested (RWF) *
                  </Label>
                  <Input
                    id="ln-amount"
                    type="number"
                    required
                    value={form.amount}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, amount: e.target.value }))
                    }
                    placeholder="500000"
                    data-ocid="loans.input"
                  />
                </div>
                <div>
                  <Label htmlFor="ln-employ" className="font-body">
                    Employment Status *
                  </Label>
                  <Input
                    id="ln-employ"
                    required
                    value={form.employment}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, employment: e.target.value }))
                    }
                    placeholder="Farmer / Employed / Self-employed"
                    data-ocid="loans.input"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="ln-purpose" className="font-body">
                  Purpose of Loan *
                </Label>
                <Textarea
                  id="ln-purpose"
                  required
                  value={form.purpose}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, purpose: e.target.value }))
                  }
                  placeholder="Describe how you will use the loan..."
                  rows={3}
                  data-ocid="loans.textarea"
                />
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="w-full btn-navy"
                data-ocid="loans.submit_button"
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin mr-2" />
                    Submitting...
                  </>
                ) : (
                  "Submit Application"
                )}
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
