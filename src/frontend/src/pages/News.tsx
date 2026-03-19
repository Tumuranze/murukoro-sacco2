import { Badge } from "@/components/ui/badge";
import { ArrowRight, Calendar } from "lucide-react";
import { motion } from "motion/react";

const articles = [
  {
    title: "Murukoro SACCO Disburses Over RWF 10 Million in Agricultural Loans",
    date: "March 10, 2026",
    category: "Loans",
    excerpt:
      "This farming season, Murukoro SACCO approved and disbursed over RWF 10 million in agricultural loans to 85 member farmers across the Rubanda District, enabling them to purchase quality seeds, fertilisers, and farming tools.",
    img: "/assets/generated/agriculture-loans.dim_700x450.jpg",
  },
  {
    title: "Annual General Meeting 2025: Members Approve Dividend Payment",
    date: "February 18, 2026",
    category: "Governance",
    excerpt:
      "At the 2025 Annual General Meeting held at the SACCO premises, members unanimously approved a dividend payment of 12% on share capital for all active members. The meeting also elected three new board members.",
    img: "/assets/generated/about-community.dim_800x500.jpg",
  },
  {
    title: "New School Fees Loan Product Launched for the 2026 Academic Year",
    date: "January 25, 2026",
    category: "Products",
    excerpt:
      "Murukoro SACCO is pleased to announce enhanced school fees loan terms for the 2026 academic year, including extended repayment periods and reduced interest rates to ensure no child misses school due to financial constraints.",
    img: "/assets/generated/school-loans.dim_700x450.jpg",
  },
  {
    title: "SACCO Partners with Local Farmers' Cooperative for Group Loans",
    date: "December 12, 2025",
    category: "Partnerships",
    excerpt:
      "A new partnership between Murukoro SACCO and the Rubanda Farmers' Cooperative was formalised, allowing group loan applications from cooperative members with simplified requirements and collective guarantor arrangements.",
    img: "/assets/generated/agriculture-loans.dim_700x450.jpg",
  },
  {
    title: "Financial Literacy Workshop Held for 120 Community Members",
    date: "November 8, 2025",
    category: "Community",
    excerpt:
      "Over 120 community members attended a free two-day financial literacy workshop organised by Murukoro SACCO. Topics covered included budgeting, saving strategies, loan management, and building credit history.",
    img: "/assets/generated/about-community.dim_800x500.jpg",
  },
  {
    title: "Murukoro SACCO Celebrates 10 Years of Community Service",
    date: "October 5, 2025",
    category: "Milestone",
    excerpt:
      "Murukoro Co-operatives Savings and Credit Society Limited marked a significant milestone by celebrating its 10th anniversary. The event was attended by over 300 members, local leaders, and well-wishers.",
    img: "/assets/generated/about-community.dim_800x500.jpg",
  },
];

const announcements = [
  {
    date: "Mar 15, 2026",
    text: "Office will be closed on March 20 for a public holiday.",
  },
  {
    date: "Mar 1, 2026",
    text: "Q1 2026 interest has been credited to all savings accounts.",
  },
  {
    date: "Feb 28, 2026",
    text: "New loan application forms are now available at the office.",
  },
  {
    date: "Feb 10, 2026",
    text: "Emergency loan processing time reduced to 24 hours.",
  },
  {
    date: "Jan 20, 2026",
    text: "Welcome to new members who joined in January 2026!",
  },
];

const badgeColors: Record<string, string> = {
  Loans: "bg-green-100 text-green-800",
  Governance: "bg-blue-100 text-blue-800",
  Products: "bg-purple-100 text-purple-800",
  Partnerships: "bg-orange-100 text-orange-800",
  Community: "bg-pink-100 text-pink-800",
  Milestone: "bg-yellow-100 text-yellow-800",
};

export default function News() {
  return (
    <div className="pt-[104px] md:pt-[88px]">
      <div className="page-header">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            News &amp; Updates
          </h1>
          <div className="w-16 h-1 bg-gold mx-auto mb-4" />
          <p className="font-body text-white/80 text-lg">
            Latest news, announcements, and updates from Murukoro SACCO
          </p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Articles */}
            <div className="lg:col-span-2 space-y-8">
              {articles.map((article, i) => (
                <motion.div
                  key={article.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="bg-white border border-border rounded-2xl overflow-hidden shadow-card card-hover"
                  data-ocid={`news.item.${i + 1}`}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3">
                    <img
                      src={article.img}
                      alt={article.title}
                      className="w-full h-48 sm:h-full object-cover"
                    />
                    <div className="sm:col-span-2 p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <span
                          className={`text-xs font-semibold px-2 py-1 rounded-full ${badgeColors[article.category] || "bg-gray-100 text-gray-800"}`}
                        >
                          {article.category}
                        </span>
                        <div className="flex items-center gap-1 text-muted-foreground text-xs">
                          <Calendar size={12} />
                          {article.date}
                        </div>
                      </div>
                      <h3 className="font-display font-bold text-lg mb-2 leading-tight">
                        {article.title}
                      </h3>
                      <p className="font-body text-muted-foreground text-sm leading-relaxed mb-4">
                        {article.excerpt}
                      </p>
                      <button
                        type="button"
                        className="text-primary text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all"
                        data-ocid={`news.button.${i + 1}`}
                      >
                        Read More <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-primary rounded-2xl p-6 text-white mb-6">
                <h3 className="font-display font-bold text-xl mb-4">
                  Announcements
                </h3>
                <div className="space-y-4">
                  {announcements.map((a) => (
                    <div
                      key={a.date}
                      className="border-b border-white/20 pb-3 last:border-0"
                    >
                      <div className="text-gold text-xs font-body mb-1">
                        {a.date}
                      </div>
                      <p className="font-body text-sm text-white/85">
                        {a.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-muted rounded-2xl p-6">
                <h3 className="font-display font-bold text-lg mb-4">
                  Categories
                </h3>
                <div className="flex flex-wrap gap-2">
                  {Object.keys(badgeColors).map((cat) => (
                    <Badge
                      key={cat}
                      className={`cursor-pointer ${badgeColors[cat]}`}
                    >
                      {cat}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
