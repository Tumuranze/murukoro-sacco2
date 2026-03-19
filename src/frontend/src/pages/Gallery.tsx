import { motion } from "motion/react";
import { useState } from "react";

type Category = "All" | "Events" | "Activities" | "Community" | "Office";

const photos = [
  {
    src: "/assets/generated/about-community.dim_800x500.jpg",
    alt: "Community savings meeting",
    category: "Community" as Category,
  },
  {
    src: "/assets/generated/agriculture-loans.dim_700x450.jpg",
    alt: "Agricultural activities",
    category: "Activities" as Category,
  },
  {
    src: "/assets/generated/business-loans.dim_700x450.jpg",
    alt: "Business market activities",
    category: "Activities" as Category,
  },
  {
    src: "/assets/generated/school-loans.dim_700x450.jpg",
    alt: "School fees beneficiaries",
    category: "Events" as Category,
  },
  {
    src: "/assets/generated/hero-banner.dim_1400x600.jpg",
    alt: "Murukoro community",
    category: "Community" as Category,
  },
  {
    src: "/assets/generated/management-man3.dim_400x400.jpg",
    alt: "Board Chairman",
    category: "Office" as Category,
  },
  {
    src: "/assets/generated/management-woman1.dim_400x400.jpg",
    alt: "Vice Chairman",
    category: "Office" as Category,
  },
  {
    src: "/assets/generated/manager-chairman.dim_400x400.jpg",
    alt: "General Manager",
    category: "Office" as Category,
  },
  {
    src: "/assets/generated/management-woman2.dim_400x400.jpg",
    alt: "Treasurer",
    category: "Office" as Category,
  },
  {
    src: "/assets/generated/management-man2.dim_400x400.jpg",
    alt: "Secretary",
    category: "Office" as Category,
  },
  {
    src: "/assets/generated/about-community.dim_800x500.jpg",
    alt: "Annual meeting",
    category: "Events" as Category,
  },
  {
    src: "/assets/generated/agriculture-loans.dim_700x450.jpg",
    alt: "Farm visit",
    category: "Activities" as Category,
  },
];

const categories: Category[] = [
  "All",
  "Events",
  "Activities",
  "Community",
  "Office",
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filtered =
    activeCategory === "All"
      ? photos
      : photos.filter((p) => p.category === activeCategory);

  return (
    <div className="pt-[104px] md:pt-[88px]">
      <div className="page-header">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Our Gallery
          </h1>
          <div className="w-16 h-1 bg-gold mx-auto mb-4" />
          <p className="font-body text-white/80 text-lg">
            Photos from our community, events, and activities
          </p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full font-body font-medium text-sm transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-white shadow-md"
                    : "bg-muted text-foreground hover:bg-primary/10"
                }`}
                data-ocid="gallery.tab"
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {filtered.map((photo, i) => (
              <motion.div
                key={photo.src + photo.alt}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="relative group cursor-pointer overflow-hidden rounded-xl shadow-card aspect-square"
                onClick={() => setLightbox(photo.src)}
                data-ocid={`gallery.item.${i + 1}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-all duration-300 flex items-end">
                  <div className="p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-white text-xs font-body">{photo.alt}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
          onKeyDown={(e) => e.key === "Escape" && setLightbox(null)}
          role="presentation"
          data-ocid="gallery.modal"
        >
          <div className="relative max-w-4xl w-full">
            <img
              src={lightbox}
              alt="Gallery"
              className="w-full rounded-xl max-h-[80vh] object-contain"
            />
            <button
              type="button"
              className="absolute top-4 right-4 text-white bg-black/50 rounded-full p-2 hover:bg-black/80"
              onClick={() => setLightbox(null)}
              data-ocid="gallery.close_button"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
