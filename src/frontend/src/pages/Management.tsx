import { motion } from "motion/react";

const team = [
  {
    name: "Jean-Paul HAKIZIMANA",
    role: "Chairman",
    img: "/assets/generated/management-man3.dim_400x400.jpg",
    initials: "JH",
    gradient: "from-blue-600 to-blue-800",
  },
  {
    name: "Marie UWIMANA",
    role: "Vice Chairman",
    img: "/assets/generated/management-woman1.dim_400x400.jpg",
    initials: "MU",
    gradient: "from-purple-600 to-purple-800",
  },
  {
    name: "Emmanuel NIYONZIMA",
    role: "General Manager",
    img: "/assets/generated/manager-chairman.dim_400x400.jpg",
    initials: "EN",
    gradient: "from-navy to-navy-dark",
  },
  {
    name: "Claudette MUKAMANA",
    role: "Treasurer",
    img: "/assets/generated/management-woman2.dim_400x400.jpg",
    initials: "CM",
    gradient: "from-pink-600 to-pink-800",
  },
  {
    name: "Joseph BIZIMANA",
    role: "Secretary",
    img: "/assets/generated/management-man2.dim_400x400.jpg",
    initials: "JB",
    gradient: "from-teal-600 to-teal-800",
  },
  {
    name: "Innocent HABIMANA",
    role: "Credit Committee Chair",
    img: null,
    initials: "IH",
    gradient: "from-indigo-500 to-indigo-700",
  },
  {
    name: "Chantal NYIRANEZA",
    role: "Supervisory Board Chair",
    img: null,
    initials: "CN",
    gradient: "from-rose-500 to-rose-700",
  },
  {
    name: "Patrick RUGAMBA",
    role: "Board Member",
    img: null,
    initials: "PR",
    gradient: "from-emerald-500 to-emerald-700",
  },
  {
    name: "Diane MUTONI",
    role: "Loans Officer",
    img: null,
    initials: "DM",
    gradient: "from-amber-500 to-amber-700",
  },
  {
    name: "François NKURUNZIZA",
    role: "Member Relations Officer",
    img: null,
    initials: "FN",
    gradient: "from-cyan-500 to-cyan-700",
  },
];

export default function Management() {
  return (
    <div className="pt-[104px] md:pt-[88px]">
      <div className="page-header">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Our Leadership Team
          </h1>
          <div className="w-16 h-1 bg-gold mx-auto mb-4" />
          <p className="font-body text-white/80 text-lg">
            Experienced leaders committed to serving our cooperative community
          </p>
        </div>
      </div>

      {/* Team Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="text-center bg-white border border-border rounded-2xl p-5 shadow-card card-hover"
                data-ocid={`management.item.${i + 1}`}
              >
                <div className="mx-auto mb-4 w-24 h-24 rounded-full overflow-hidden">
                  {member.img ? (
                    <img
                      src={member.img}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div
                      className={`w-full h-full bg-gradient-to-br ${member.gradient} flex items-center justify-center text-white font-display font-bold text-xl`}
                    >
                      {member.initials}
                    </div>
                  )}
                </div>
                <h3 className="font-display font-bold text-base leading-tight mb-1">
                  {member.name}
                </h3>
                <p className="font-body text-sm text-primary font-medium">
                  {member.role}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Chairman's Message */}
      <section className="py-16 bg-muted">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-card overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-3">
              <div className="bg-primary p-8 flex flex-col justify-center items-center text-white text-center">
                <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-4 border-white/30">
                  <img
                    src="/assets/generated/management-man3.dim_400x400.jpg"
                    alt="Chairman"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="font-display font-bold text-lg">
                  Jean-Paul HAKIZIMANA
                </div>
                <div className="font-body text-white/70 text-sm">
                  Chairman, Board of Directors
                </div>
                <div className="mt-3 text-gold text-xs">MURUKORO SACCO</div>
              </div>
              <div className="md:col-span-2 p-8">
                <div className="text-gold text-sm font-body font-semibold uppercase tracking-wider mb-2">
                  Message from the Chairman
                </div>
                <h2 className="font-display text-2xl font-bold text-primary mb-4">
                  Building a Stronger Future Together
                </h2>
                <blockquote className="font-body text-muted-foreground leading-relaxed space-y-3 italic">
                  <p>
                    "On behalf of the Board of Directors, management, and staff
                    of Murukoro Co-operatives Savings and Credit Society
                    Limited, I extend warm greetings to all our valued members
                    and the broader community of Rubanda District."
                  </p>
                  <p>
                    "Since our founding, we have been driven by one unwavering
                    commitment: to empower every family in Murukoro, Butare, and
                    Muko with the financial tools they need to thrive. Our
                    motto, 'Work Hard and Save for the Future,' is not just
                    words — it is the spirit of every member who trusts us with
                    their savings and dreams."
                  </p>
                  <p>
                    "Together, we are building a cooperative that uplifts every
                    member. Thank you for your continued trust and loyalty."
                  </p>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
