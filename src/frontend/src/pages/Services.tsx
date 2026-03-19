import { Link } from "@tanstack/react-router";
import {
  AlertCircle,
  Briefcase,
  Building,
  GraduationCap,
  HeartHandshake,
  PiggyBank,
  Sprout,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";

const services = [
  {
    icon: PiggyBank,
    title: "Savings Mobilisation",
    desc: "Our savings programs help members build financial discipline and grow their wealth over time. We offer various savings products including regular savings, fixed deposit accounts, and voluntary savings plans. Members earn competitive interest on their deposits, ensuring their money works for them.",
    benefits: [
      "Competitive interest rates",
      "Flexible deposit schedules",
      "Safe and insured deposits",
      "Monthly statements",
    ],
  },
  {
    icon: HeartHandshake,
    title: "Social Welfare Support",
    desc: "We stand with our members during life's most challenging moments. Our social welfare fund provides financial assistance during funerals, medical emergencies, and other critical events that require community support.",
    benefits: [
      "Funeral assistance",
      "Medical emergency support",
      "Community event support",
      "Member solidarity fund",
    ],
  },
  {
    icon: Building,
    title: "Rental Services",
    desc: "Murukoro SACCO owns and manages income-generating properties that contribute to the cooperative's revenue. Members benefit from the profits generated through our rental portfolio, which is reinvested into better services and dividends.",
    benefits: [
      "Revenue sharing for members",
      "Property investment returns",
      "Dividend payments",
      "Asset growth",
    ],
  },
  {
    icon: TrendingUp,
    title: "Financial Advisory",
    desc: "Our experienced staff provide financial guidance to help members make informed decisions about savings, investments, and borrowing. We believe in empowering members with knowledge.",
    benefits: [
      "Personal finance planning",
      "Business advisory",
      "Investment guidance",
      "Financial literacy workshops",
    ],
  },
];

const loans = [
  {
    icon: Sprout,
    title: "Agricultural Loans",
    color: "bg-green-100 text-green-700",
    desc: "Finance your farm, buy seeds, equipment, and livestock. Ideal for smallholder farmers in the Rubanda area.",
  },
  {
    icon: Briefcase,
    title: "Business Loans",
    color: "bg-blue-100 text-blue-700",
    desc: "Grow your small or medium enterprise. For traders, artisans, and entrepreneurs across our community.",
  },
  {
    icon: GraduationCap,
    title: "School Fees Loans",
    color: "bg-purple-100 text-purple-700",
    desc: "Keep your children in school. Cover tuition, boarding, and school materials without financial stress.",
  },
  {
    icon: AlertCircle,
    title: "Emergency Loans",
    color: "bg-orange-100 text-orange-700",
    desc: "Quick access to funds during urgent situations like medical bills, family emergencies, and unexpected expenses.",
  },
];

export default function Services() {
  return (
    <div className="pt-[104px] md:pt-[88px]">
      <div className="page-header">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Our Services
          </h1>
          <div className="w-16 h-1 bg-gold mx-auto mb-4" />
          <p className="font-body text-white/80 text-lg">
            Comprehensive financial and community services for our members
          </p>
        </div>
      </div>

      {/* Core Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Core Services</h2>
            <div className="w-16 h-1 bg-gold mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white border border-border rounded-2xl p-8 shadow-card card-hover"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <s.icon size={28} className="text-primary" />
                </div>
                <h3 className="font-display text-2xl font-bold mb-3">
                  {s.title}
                </h3>
                <p className="font-body text-muted-foreground leading-relaxed mb-5">
                  {s.desc}
                </p>
                <ul className="space-y-2">
                  {s.benefits.map((b) => (
                    <li
                      key={b}
                      className="flex items-center gap-2 text-sm font-body"
                    >
                      <div className="w-2 h-2 rounded-full bg-gold shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Loan Products Overview */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Loan Products</h2>
            <div className="w-16 h-1 bg-gold mx-auto mb-4" />
            <p className="section-subtitle">
              Tailored credit solutions for every need
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {loans.map((l, i) => (
              <motion.div
                key={l.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-card card-hover text-center"
              >
                <div
                  className={`w-14 h-14 rounded-full ${l.color} flex items-center justify-center mx-auto mb-4`}
                >
                  <l.icon size={26} />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">
                  {l.title}
                </h3>
                <p className="font-body text-muted-foreground text-sm mb-4">
                  {l.desc}
                </p>
                <Link
                  to="/loans"
                  className="text-primary text-sm font-semibold hover:underline"
                  data-ocid="services.loans.link"
                >
                  View Details →
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/loans"
              className="btn-navy"
              data-ocid="services.primary_button"
            >
              View All Loan Details
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
