import { useParams, Link } from "react-router-dom";
import { useStore } from "@/context/StoreContext";
import { useLang, useLocalizedText } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import { ArrowLeft, Plus, Quote, Instagram } from "lucide-react";
import Footer from "@/components/Footer";

const CollectionDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { getCollectionBySlug } = useStore();
  const { t } = useLang();
  const lt = useLocalizedText();
  const collection = getCollectionBySlug(slug || "");

  if (!collection) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="font-display text-4xl text-foreground mb-4">{t("collection.notFound")}</h1>
          <Link to="/" className="text-accent hover:underline font-body text-sm">{t("collection.returnHome")}</Link>
        </div>
      </div>
    );
  }

  const isDark = collection.textColor === "light";

  return (
    <main>
      {/* Hero with Ken Burns */}
      <section className="relative h-[100svh] overflow-hidden" style={{ backgroundColor: collection.backgroundColor }}>
        <div className="absolute inset-0 animate-ken-burns">
          <img src={collection.image} alt={collection.name} className="w-full h-full object-cover opacity-60" loading="lazy" />
        </div>
        <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${collection.backgroundColor} 0%, transparent 50%, ${collection.backgroundColor}88 100%)` }} />

        {/* Floating glass back button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="fixed top-20 left-4 md:left-6 z-30"
        >
          <Link
            to="/"
            className="glass w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center hover:bg-ivory/10 transition-all duration-300"
          >
            <ArrowLeft size={16} className={isDark ? "text-ivory" : "text-noir"} />
          </Link>
        </motion.div>

        <div className="relative z-10 h-full flex flex-col items-center justify-center -mt-16 px-4 md:px-6 text-center">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className={`font-body text-[10px] md:text-xs tracking-[0.4em] uppercase mb-3 md:mb-4 ${isDark ? "text-ivory/60" : "text-noir/60"}`}>
            {lt(collection.tagline)}
          </motion.p>

          {/* Clip-path reveal title */}
          <motion.h1
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className={`font-display text-5xl md:text-8xl lg:text-9xl font-light tracking-wider ${isDark ? "text-ivory" : "text-noir"}`}
          >
            {collection.name}
          </motion.h1>

          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1, delay: 0.6 }}
            className="w-16 md:w-20 h-px gradient-gold mt-6 md:mt-8" />
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
            className={`font-body text-xs tracking-wider mt-4 ${isDark ? "text-ivory/50" : "text-noir/50"}`}>
            {collection.pieceCount} {t("nav.pieces")}
          </motion.p>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-10">
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }} className={`w-px h-10 md:h-12 ${isDark ? "bg-ivory/30" : "bg-noir/30"}`} />
        </motion.div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-background">
        <div className="max-w-2xl mx-auto text-center">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="font-display text-3xl md:text-4xl text-foreground mb-6 md:mb-8">{t("collection.theStory")}</motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
            className="font-body text-sm md:text-base leading-relaxed text-muted-foreground">{lt(collection.description)}</motion.p>
        </div>
      </section>

      {/* Gallery with varied aspect ratios and hover overlays */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-secondary/30">
        <div className="container mx-auto">
          <h2 className="font-display text-3xl md:text-4xl text-center text-foreground mb-12 md:mb-16">{t("collection.thePieces")}</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
            {(collection.galleryImages.length > 0
              ? collection.galleryImages
              : [...Array(6)].map(() => collection.image)
            ).map((imgSrc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group"
              >
                <div className={`${i % 3 === 2 ? "aspect-[4/3]" : "aspect-[3/4]"} overflow-hidden rounded-sm shadow-card relative`}>
                  <img
                    src={imgSrc}
                    alt={`${collection.name} piece ${i + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:rotate-[1deg]"
                  />
                  {/* Hover overlay with Plus icon */}
                  <div className="absolute inset-0 bg-noir/0 group-hover:bg-noir/30 transition-all duration-500 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full border border-ivory/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 scale-75 group-hover:scale-100">
                      <Plus size={18} className="text-ivory" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote with decorative icon */}
      <section className="py-20 md:py-32 px-4 md:px-6" style={{ backgroundColor: collection.backgroundColor }}>
        <div className="max-w-3xl mx-auto text-center">
          <Quote size={48} className={`mx-auto mb-6 ${isDark ? "text-ivory/10" : "text-noir/10"}`} />
          <motion.p
            initial={{ opacity: 0, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className={`font-display text-xl md:text-3xl lg:text-4xl italic font-light leading-relaxed text-balance ${isDark ? "text-ivory/80" : "text-noir/80"}`}
          >
            "{(() => { const q = collection.sections.find((s) => s.type === "quote")?.description; return q ? lt(q) : t("collection.defaultQuote", { name: collection.name }); })()}"
          </motion.p>
        </div>
      </section>

      {/* CTA with shimmer */}
      <section className="relative py-20 md:py-28 px-4 md:px-6 bg-foreground text-center overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={collection.image} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Instagram size={24} className="text-gold mx-auto mb-4" />
            <h3 className="font-display text-2xl md:text-4xl text-background mb-4">{t("collection.interested")}</h3>
            <p className="font-body text-sm text-background/60 mb-8 max-w-md mx-auto">{t("collection.reachOut")}</p>
            <a
              href="https://www.instagram.com/tm.creation_"
              target="_blank"
              rel="noopener noreferrer"
              className="shimmer-btn inline-flex items-center gap-3 px-10 py-4 border border-gold/40 text-background font-body text-xs tracking-[0.3em] uppercase hover:bg-gold hover:text-noir hover:border-gold transition-all duration-500"
            >
              {t("collection.contactUs")}
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default CollectionDetail;
