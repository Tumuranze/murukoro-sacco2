import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Banknote,
  Building,
  CheckCircle,
  HeartHandshake,
  Loader2,
  PiggyBank,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";

const services = [
  {
    icon: PiggyBank,
    title: "Savings Mobilisation",
    desc: "Build your wealth with our flexible savings accounts. We offer competitive interest rates and secure deposit options for all members.",
    href: "/services",
  },
  {
    icon: TrendingUp,
    title: "Loan Products",
    desc: "Access agricultural, business, school fees, and emergency loans with fair interest rates and flexible repayment schedules.",
    href: "/loans",
  },
  {
    icon: HeartHandshake,
    title: "Social Welfare",
    desc: "We support our members during life's important moments — funerals, medical emergencies, and community celebrations.",
    href: "/services",
  },
  {
    icon: Building,
    title: "Rental Services",
    desc: "Benefit from SACCO-owned property rental services generating returns for our members and the cooperative.",
    href: "/services",
  },
];

const loanProducts = [
  {
    title: "Agricultural Loan",
    img: "/assets/generated/agriculture-loans.dim_700x450.jpg",
    rate: "1.5%/month",
    max: "RWF 5,000,000",
    period: "Up to 36 months",
    color: "bg-green-50",
    badge: "bg-green-100 text-green-800",
  },
  {
    title: "Business Loan",
    img: "/assets/generated/business-loans.dim_700x450.jpg",
    rate: "1.8%/month",
    max: "RWF 10,000,000",
    period: "Up to 24 months",
    color: "bg-blue-50",
    badge: "bg-blue-100 text-blue-800",
  },
  {
    title: "School Fees Loan",
    img: "/assets/generated/school-loans.dim_700x450.jpg",
    rate: "1.0%/month",
    max: "RWF 2,000,000",
    period: "Up to 12 months",
    color: "bg-purple-50",
    badge: "bg-purple-100 text-purple-800",
  },
  {
    title: "Emergency Loan",
    img: "/assets/generated/agriculture-loans.dim_700x450.jpg",
    rate: "2.0%/month",
    max: "RWF 500,000",
    period: "Up to 6 months",
    color: "bg-orange-50",
    badge: "bg-orange-100 text-orange-800",
  },
];

const testimonials = [
  {
    name: "Ange Uwase",
    role: "Farmer, Rubanda District",
    text: "The agricultural loan from Murukoro SACCO transformed my farm. I was able to buy quality seeds and equipment. My harvest doubled that season!",
    stars: 5,
  },
  {
    name: "Jean Baptiste Nshimiyimana",
    role: "Small Business Owner",
    text: "I started my shop with a business loan from Murukoro SACCO. The process was simple, the staff were helpful, and the repayment terms were very fair.",
    stars: 5,
  },
  {
    name: "Chantale Mukandutiye",
    role: "Parent, Butare",
    text: "Thanks to the school fees loan, my children never missed a term. Murukoro SACCO truly cares about the future of our families.",
    stars: 5,
  },
];

const stats = [
  { icon: Users, value: "500+", label: "Active Members" },
  { icon: Award, value: "10+", label: "Years Serving" },
  { icon: Banknote, value: "RWF 50M+", label: "Loans Disbursed" },
  { icon: TrendingUp, value: "4", label: "Loan Products" },
];

export default function Home() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [subLoading, setSubLoading] = useState(false);
  const { actor } = useActor();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) return;
    setSubLoading(true);
    try {
      await actor.subscribeNewsletter(email, name);
      toast.success("Subscribed successfully! Welcome to our newsletter.");
      setEmail("");
      setName("");
    } catch {
      toast.error("Failed to subscribe. Please try again.");
    } finally {
      setSubLoading(false);
    }
  };

  return (
    <div className="pt-[104px] md:pt-[88px]">
      {/* Hero */}
      <section
        className="relative min-h-[85vh] flex items-center justify-center text-white"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-banner.dim_1400x600.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-primary/80" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-block bg-gold/20 border border-gold/40 text-gold text-xs font-body px-4 py-1 rounded-full mb-6 tracking-wider uppercase">
              Reg No: 10203/RC5
            </div>
            <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              MURUKORO CO-OPERATIVES
              <br />
              <span className="text-gold">SAVINGS &amp; CREDIT</span>
              <br />
              SOCIETY LIMITED
            </h1>
            <p className="font-body text-lg md:text-xl text-white/85 mb-4 italic">
              &ldquo;Work Hard and Save for the Future&rdquo;
            </p>
            <p className="font-body text-white/70 mb-10 max-w-2xl mx-auto">
              Empowering the community of Murukoro, Butare, Muko, and Rubanda
              District through cooperative savings and accessible credit
              services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/membership"
                className="btn-navy text-base py-3 px-8"
                data-ocid="hero.primary_button"
              >
                Join Now
              </Link>
              <Link
                to="/loans"
                className="btn-outline-white text-base py-3 px-8"
                data-ocid="hero.secondary_button"
              >
                Apply for Loan
              </Link>
            </div>
          </motion.div>
        </div>
        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-b from-transparent to-white" />
      </section>

      {/* Stats */}
      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, si) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: si * 0.1 }}
              className="text-center p-6 rounded-xl shadow-card bg-white border border-border"
            >
              <s.icon className="mx-auto mb-3 text-primary" size={32} />
              <div className="font-display text-3xl font-bold text-primary">
                {s.value}
              </div>
              <div className="font-body text-sm text-muted-foreground mt-1">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Our Services</h2>
            <div className="w-16 h-1 bg-gold mx-auto mb-4" />
            <p className="section-subtitle max-w-2xl mx-auto">
              We offer a full range of financial and community services designed
              to uplift our members.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-xl shadow-card p-6 card-hover flex flex-col"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <s.icon className="text-primary" size={28} />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {s.title}
                </h3>
                <p className="font-body text-muted-foreground text-sm flex-1">
                  {s.desc}
                </p>
                <Link
                  to={s.href}
                  className="mt-4 text-primary text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all"
                  data-ocid="services.link"
                >
                  Learn More <ArrowRight size={14} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About teaser */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <img
                src="/assets/generated/about-community.dim_800x500.jpg"
                alt="Community meeting"
                className="rounded-2xl shadow-xl w-full object-cover h-80 lg:h-96"
              />
              <div className="absolute -bottom-4 -right-4 bg-primary text-white rounded-xl p-4 shadow-lg">
                <div className="font-display text-2xl font-bold">10+</div>
                <div className="font-body text-xs text-white/80">
                  Years of Trust
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-gold text-sm font-body font-semibold uppercase tracking-wider mb-2">
              About Us
            </div>
            <h2 className="section-title mb-4">
              Building Stronger Communities Together
            </h2>
            <div className="w-16 h-1 bg-gold mb-6" />
            <p className="font-body text-muted-foreground leading-relaxed mb-4">
              Murukoro Co-operatives Savings and Credit Society Limited was
              established to empower the people of Murukoro, Butare, Muko, and
              Rubanda District. We believe that through cooperative savings and
              fair credit access, every family can build a better future.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed mb-6">
              With over 500 active members and growing, we continue to serve our
              community with integrity, transparency, and a genuine commitment
              to financial inclusion.
            </p>
            <div className="space-y-3 mb-8">
              {[
                "Member-owned cooperative",
                "Regulated financial institution",
                "Community-focused lending",
                "Competitive savings rates",
              ].map((v) => (
                <div
                  key={v}
                  className="flex items-center gap-2 font-body text-sm"
                >
                  <CheckCircle size={16} className="text-primary shrink-0" />
                  <span>{v}</span>
                </div>
              ))}
            </div>
            <Link
              to="/about"
              className="btn-navy"
              data-ocid="about.primary_button"
            >
              Learn Our Story
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Loan Products */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Our Loan Products</h2>
            <div className="w-16 h-1 bg-gold mx-auto mb-4" />
            <p className="section-subtitle">
              Flexible loans tailored for every need
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {loanProducts.map((loan, i) => (
              <motion.div
                key={loan.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-xl shadow-card overflow-hidden card-hover"
              >
                <div className="relative h-44">
                  <img
                    src={loan.img}
                    alt={loan.title}
                    className="w-full h-full object-cover"
                  />
                  <span
                    className={`absolute top-3 right-3 text-xs font-semibold px-2 py-1 rounded-full ${loan.badge}`}
                  >
                    {loan.rate}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-lg mb-3">
                    {loan.title}
                  </h3>
                  <div className="space-y-1 text-sm font-body text-muted-foreground mb-4">
                    <div>
                      Max:{" "}
                      <span className="text-foreground font-medium">
                        {loan.max}
                      </span>
                    </div>
                    <div>
                      Term:{" "}
                      <span className="text-foreground font-medium">
                        {loan.period}
                      </span>
                    </div>
                  </div>
                  <Link
                    to="/loans"
                    className="text-primary text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all"
                    data-ocid="loans.link"
                  >
                    Apply Now <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-primary">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
              What Our Members Say
            </h2>
            <div className="w-16 h-1 bg-gold mx-auto mb-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
              >
                <div className="flex mb-3">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: star index is stable
                    <Star key={j} size={14} className="text-gold fill-gold" />
                  ))}
                </div>
                <p className="font-body text-white/85 text-sm leading-relaxed mb-4 italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div>
                  <div className="font-display font-semibold text-white">
                    {t.name}
                  </div>
                  <div className="font-body text-white/60 text-xs">
                    {t.role}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-white">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="section-title mb-3">Stay Informed</h2>
          <div className="w-16 h-1 bg-gold mx-auto mb-4" />
          <p className="section-subtitle mb-8">
            Subscribe to our newsletter for updates, new products, and community
            news.
          </p>
          <form
            onSubmit={handleSubscribe}
            className="flex flex-col sm:flex-row gap-3"
          >
            <Input
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="flex-1"
              data-ocid="newsletter.input"
            />
            <Input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1"
              data-ocid="newsletter.input"
            />
            <Button
              type="submit"
              disabled={subLoading}
              className="btn-navy"
              data-ocid="newsletter.submit_button"
            >
              {subLoading ? (
                <Loader2 size={16} className="animate-spin mr-2" />
              ) : null}
              Subscribe
            </Button>
          </form>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-12 bg-muted">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="section-title mb-4">Ready to Start Saving?</h2>
          <p className="section-subtitle mb-8">
            Join hundreds of members already building their future with Murukoro
            SACCO.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/membership"
              className="btn-navy"
              data-ocid="cta.primary_button"
            >
              Become a Member
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary rounded font-semibold hover:bg-primary hover:text-white transition-all font-body"
              data-ocid="cta.secondary_button"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
