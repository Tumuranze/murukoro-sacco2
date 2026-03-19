import { CheckCircle, Eye, Heart, Target } from "lucide-react";
import { motion } from "motion/react";

const values = [
  {
    icon: Heart,
    title: "Integrity",
    desc: "We operate with honesty and transparency in all our dealings.",
  },
  {
    icon: Target,
    title: "Member Focus",
    desc: "Every decision is made with the best interests of our members in mind.",
  },
  {
    icon: CheckCircle,
    title: "Accountability",
    desc: "We hold ourselves to the highest standards of financial management.",
  },
  {
    icon: Eye,
    title: "Inclusivity",
    desc: "We welcome all community members regardless of income level.",
  },
];

export default function About() {
  return (
    <div className="pt-[104px] md:pt-[88px]">
      {/* Header */}
      <div className="page-header">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            About Us
          </h1>
          <div className="w-16 h-1 bg-gold mx-auto mb-4" />
          <p className="font-body text-white/80 text-lg">
            Our story, mission, and commitment to the Murukoro community
          </p>
        </div>
      </div>

      {/* History */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-gold text-sm font-body font-semibold uppercase tracking-wider mb-2">
              Our Story
            </div>
            <h2 className="section-title mb-4">
              A Community Institution Built on Trust
            </h2>
            <div className="w-16 h-1 bg-gold mb-6" />
            <p className="font-body text-muted-foreground leading-relaxed mb-4">
              MURUKORO CO-OPERATIVES SAVINGS AND CREDIT SOCIETY LIMITED was
              founded by community members in Murukoro, Butare, Muko, Rubanda
              District, with one clear goal: to give ordinary people access to
              safe savings and affordable credit.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed mb-4">
              Registered under Reg No. 10203/RC5, we operate under the
              cooperative principles of democratic member control, economic
              participation, and community concern. Over more than a decade, we
              have grown from a small community group into a recognized
              financial institution serving hundreds of families.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed mb-4">
              Our motto —{" "}
              <em className="text-primary font-semibold">
                "Work Hard and Save for the Future"
              </em>{" "}
              — reflects our belief that financial security is built through
              discipline, community support, and access to the right tools.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {[
                { label: "Registered", val: "10203/RC5" },
                { label: "Location", val: "Rubanda District" },
                { label: "Members", val: "500+" },
                { label: "Loans Given", val: "RWF 50M+" },
              ].map((s) => (
                <div key={s.label} className="p-4 bg-muted rounded-lg">
                  <div className="font-display font-bold text-primary text-lg">
                    {s.val}
                  </div>
                  <div className="font-body text-xs text-muted-foreground">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img
              src="/assets/generated/about-community.dim_800x500.jpg"
              alt="Community meeting"
              className="rounded-2xl shadow-xl w-full object-cover h-[450px]"
            />
          </motion.div>
        </div>
      </section>

      {/* Mission, Vision */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Our Direction</h2>
            <div className="w-16 h-1 bg-gold mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-primary text-white rounded-2xl p-8"
            >
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-4">
                <Target size={24} className="text-white" />
              </div>
              <h3 className="font-display text-2xl font-bold mb-4">
                Our Mission
              </h3>
              <p className="font-body text-white/85 leading-relaxed">
                To mobilise savings from members and provide affordable credit
                services that promote economic growth, social welfare, and
                financial security for every household in our community.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-card border border-border"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Eye size={24} className="text-primary" />
              </div>
              <h3 className="font-display text-2xl font-bold text-primary mb-4">
                Our Vision
              </h3>
              <p className="font-body text-muted-foreground leading-relaxed">
                To be the most trusted and impactful cooperative financial
                institution in Rubanda District, empowering members to achieve
                lasting prosperity through cooperative principles.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Our Core Values</h2>
            <div className="w-16 h-1 bg-gold mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 bg-muted rounded-xl card-hover"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <v.icon size={26} className="text-primary" />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">
                  {v.title}
                </h3>
                <p className="font-body text-muted-foreground text-sm">
                  {v.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Why Choose Murukoro SACCO?
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mb-10" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            {[
              "Member-owned and democratically controlled",
              "Low interest rates compared to commercial banks",
              "Flexible loan repayment schedules",
              "No hidden fees or charges",
              "Fast loan approval process",
              "Social welfare support for members",
              "Safe and secure savings",
              "Dedicated, experienced staff",
            ].map((item) => (
              <div
                key={item.slice(0, 20)}
                className="flex items-center gap-3 bg-white/10 rounded-lg p-3"
              >
                <CheckCircle size={16} className="text-gold shrink-0" />
                <span className="font-body text-white text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
