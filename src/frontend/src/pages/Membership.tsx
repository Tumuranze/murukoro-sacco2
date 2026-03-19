import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  CheckCircle,
  Heart,
  Loader2,
  Shield,
  TrendingUp,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";

const steps = [
  {
    num: "01",
    title: "Visit the Office",
    desc: "Come to our office in Murukoro, Butare, Muko during working hours and speak to our membership officer.",
  },
  {
    num: "02",
    title: "Submit Documents",
    desc: "Provide your National ID, passport photo, and completed membership application form.",
  },
  {
    num: "03",
    title: "Pay Registration Fee",
    desc: "Pay the required membership registration fee and initial share capital contribution.",
  },
  {
    num: "04",
    title: "Start Saving!",
    desc: "Once approved, begin making regular deposits and enjoy all SACCO membership benefits.",
  },
];

const benefits = [
  "Access to all four loan products at competitive rates",
  "Earn dividends from SACCO profits annually",
  "Social welfare support during emergencies and funerals",
  "Safe, insured savings with interest earnings",
  "Free financial literacy training and workshops",
  "Participate in SACCO governance and elections",
  "Access to rental services and business referrals",
  "Group savings programmes and investment clubs",
  "Networking with fellow community entrepreneurs",
  "Priority processing for all financial services",
];

const requirements = [
  "Valid National Identification Card (ID)",
  "Two recent passport-size photographs",
  "Completed membership application form",
  "Initial registration fee (RWF 5,000)",
  "Minimum share capital contribution (RWF 20,000)",
  "Commitment to regular monthly savings",
];

export default function Membership() {
  const { actor } = useActor();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    nationalId: "",
    occupation: "",
    address: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) return;
    setLoading(true);
    try {
      await actor.applyMembership(
        form.fullName,
        form.email,
        form.phone,
        form.nationalId,
        form.occupation,
        form.address,
      );
      setSuccess(true);
      toast.success(
        "Membership application submitted! We will review and contact you.",
      );
      setForm({
        fullName: "",
        email: "",
        phone: "",
        nationalId: "",
        occupation: "",
        address: "",
      });
    } catch {
      toast.error("Failed to submit. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-[104px] md:pt-[88px]">
      <div className="page-header">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Membership
          </h1>
          <div className="w-16 h-1 bg-gold mx-auto mb-4" />
          <p className="font-body text-white/80 text-lg">
            Join the Murukoro SACCO family and build your financial future
          </p>
        </div>
      </div>

      {/* Stats highlight */}
      <section className="py-10 bg-white">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Users, val: "500+", label: "Active Members" },
            { icon: Shield, val: "10+", label: "Years of Trust" },
            { icon: TrendingUp, val: "RWF 50M+", label: "Total Loans" },
            { icon: Heart, val: "100%", label: "Community Owned" },
          ].map((s) => (
            <div key={s.label} className="text-center p-5 bg-muted rounded-xl">
              <s.icon className="mx-auto mb-2 text-primary" size={28} />
              <div className="font-display text-2xl font-bold text-primary">
                {s.val}
              </div>
              <div className="font-body text-xs text-muted-foreground">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How to join */}
      <section className="py-16 bg-muted">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">How to Become a Member</h2>
            <div className="w-16 h-1 bg-gold mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-card text-center relative"
              >
                <div className="w-12 h-12 rounded-full bg-primary text-white font-display font-bold text-lg flex items-center justify-center mx-auto mb-4">
                  {step.num}
                </div>
                <h3 className="font-display font-bold text-lg mb-2">
                  {step.title}
                </h3>
                <p className="font-body text-muted-foreground text-sm">
                  {step.desc}
                </p>
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 -right-3 text-primary font-bold text-xl z-10">
                    ›
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements & Benefits */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="section-title mb-4">Requirements</h2>
            <div className="w-16 h-1 bg-gold mb-6" />
            <ul className="space-y-3">
              {requirements.map((r, i) => (
                <li
                  key={r}
                  className="flex items-start gap-3 p-3 bg-muted rounded-lg"
                >
                  <div className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <span className="font-body text-sm">{r}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="section-title mb-4">Member Benefits</h2>
            <div className="w-16 h-1 bg-gold mb-6" />
            <ul className="space-y-2">
              {benefits.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-2 font-body text-sm"
                >
                  <CheckCircle
                    size={16}
                    className="text-primary shrink-0 mt-0.5"
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-16 bg-muted" id="apply">
        <div className="max-w-2xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="section-title mb-3">Apply for Membership</h2>
            <div className="w-16 h-1 bg-gold mx-auto mb-4" />
            <p className="section-subtitle">
              Fill in your details and we will process your application.
            </p>
          </div>
          {success ? (
            <div
              className="text-center py-12 bg-green-50 rounded-2xl border border-green-200"
              data-ocid="membership.success_state"
            >
              <CheckCircle size={48} className="text-green-600 mx-auto mb-4" />
              <h3 className="font-display text-2xl font-bold text-green-800 mb-2">
                Application Received!
              </h3>
              <p className="font-body text-green-700">
                Welcome to the Murukoro SACCO family. We will be in touch soon!
              </p>
              <button
                type="button"
                className="mt-6 btn-navy"
                onClick={() => setSuccess(false)}
                data-ocid="membership.secondary_button"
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
                  <Label htmlFor="m-name" className="font-body">
                    Full Name *
                  </Label>
                  <Input
                    id="m-name"
                    required
                    value={form.fullName}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, fullName: e.target.value }))
                    }
                    placeholder="Jean Paul Hakizimana"
                    data-ocid="membership.input"
                  />
                </div>
                <div>
                  <Label htmlFor="m-email" className="font-body">
                    Email Address *
                  </Label>
                  <Input
                    id="m-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, email: e.target.value }))
                    }
                    placeholder="your@email.com"
                    data-ocid="membership.input"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="m-phone" className="font-body">
                    Phone Number *
                  </Label>
                  <Input
                    id="m-phone"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, phone: e.target.value }))
                    }
                    placeholder="0788000000"
                    data-ocid="membership.input"
                  />
                </div>
                <div>
                  <Label htmlFor="m-nid" className="font-body">
                    National ID Number *
                  </Label>
                  <Input
                    id="m-nid"
                    required
                    value={form.nationalId}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, nationalId: e.target.value }))
                    }
                    placeholder="1 XXXX X XXXXXXX X XX"
                    data-ocid="membership.input"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="m-occ" className="font-body">
                  Occupation *
                </Label>
                <Input
                  id="m-occ"
                  required
                  value={form.occupation}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, occupation: e.target.value }))
                  }
                  placeholder="Farmer / Trader / Teacher..."
                  data-ocid="membership.input"
                />
              </div>
              <div>
                <Label htmlFor="m-addr" className="font-body">
                  Home Address *
                </Label>
                <Textarea
                  id="m-addr"
                  required
                  value={form.address}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, address: e.target.value }))
                  }
                  placeholder="Village, Sector, District..."
                  rows={3}
                  data-ocid="membership.textarea"
                />
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="w-full btn-navy"
                data-ocid="membership.submit_button"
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
