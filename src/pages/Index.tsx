import { Link } from "react-router-dom";
import { useStore, FeaturedProduct } from "@/context/StoreContext";
import { useLang, useLocalizedText } from "@/context/LanguageContext";
import { motion, useScroll, useTransform, useMotionValue, useInView } from "framer-motion";
import { useRef, useState, useEffect, useCallback, MouseEvent as ReactMouseEvent } from "react";
import heroBanner from "@/assets/hero-banner.jpg";
import collectionRamadan from "@/assets/collection-ramadan.jpg";
import collectionAmazigh from "@/assets/collection-amazigh.jpg";
import atelierImg from "@/assets/about-atelier.jpg";
import logoWhite from "@/assets/logos/tm-logo-white.png";
import logoGreen from "@/assets/logos/tm-logo-green.png";
import Footer from "@/components/Footer";
import { ArrowRight, Instagram, Diamond, ChevronDown, Quote, Scissors, Fingerprint, Sparkle, Zap } from "lucide-react";

/* ─── Animated Counter ─── */
const CountUp = ({ target, suffix = "" }: { target: number; suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1800;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
      else { setCount(target); setDone(true); }
    };
    requestAnimationFrame(step);
  }, [isInView, target]);

  return (
    <span ref={ref} className={done ? "animate-count-up-pulse" : ""}>
      {count}{suffix}
    </span>
  );
};

/* ─── 3D Tilt Card ─── */
const TiltCard = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("");

  const handleMouseMove = useCallback((e: ReactMouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTransform(`perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale3d(1.02,1.02,1.02)`);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTransform("perspective(800px) rotateY(0deg) rotateX(0deg) scale3d(1,1,1)");
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform, transition: "transform 0.4s cubic-bezier(0.25,0.1,0.25,1)" }}
      className={className}
    >
      {children}
    </div>
  );
};

/* ─── Marquee ─── */
const Marquee = () => {
  const { t } = useLang();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="overflow-hidden py-4 md:py-6 bg-foreground"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: hovered ? 40 : 20, repeat: Infinity, ease: "linear" }}
        className="flex whitespace-nowrap"
      >
        {[...Array(2)].map((_, i) => (
          <span key={i} className="flex items-center">
            {[t("marquee.unique"), "Soltana", t("marquee.creation"), "Sahara", t("marquee.atelier"), "Nuit", t("marquee.handcrafted"), "Tunisia", t("marquee.elegance")].map((word, j) => (
              <span key={`${word}-${j}`} className="flex items-center mx-4 md:mx-8">
                <span className="font-display text-lg md:text-2xl text-background/90 italic">{word}</span>
                <Diamond size={10} className="ml-4 md:ml-8 text-gold" />
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

/* ─── DNA Icons mapping ─── */
const dnaIcons = [Scissors, Fingerprint, Sparkle, Zap];

/* ─── Product Card ─── */
const ProductCard = ({ product, lt, t }: { product: FeaturedProduct; lt: (text: { fr: string; en: string }) => string; t: (key: any) => string }) => (
  <TiltCard>
    <div className="aspect-[3/4] overflow-hidden rounded-sm shadow-card relative">
      {product.image ? (
        <img src={product.image} alt={product.name} loading="lazy" className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110" />
      ) : (
        <div className="w-full h-full bg-secondary flex items-center justify-center">
          <span className="font-display text-muted-foreground/30 text-2xl">{product.name?.[0] || "?"}</span>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-noir/80 via-noir/20 to-transparent group-hover:from-noir/90 transition-all duration-500" />
      <div className="absolute bottom-0 left-0 right-0 p-3 md:p-5">
        <h3 className="font-display text-base md:text-lg text-ivory">{product.name}</h3>
        {product.price && (
          <p className="font-body text-[10px] md:text-xs tracking-[0.15em] text-gold mt-1">{product.price}</p>
        )}
        <p className="font-body text-[9px] md:text-[11px] text-ivory/50 mt-1 line-clamp-2">{lt(product.description)}</p>
      </div>
    </div>
  </TiltCard>
);

/* ─── Homepage ─── */
const HomePage = () => {
  const { collections, heroConfig, featuredProducts } = useStore();
  const { t } = useLang();
  const lt = useLocalizedText();
  const featured = collections.filter((c) => c.featured);
  const allCollections = collections;

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroScale = useTransform(heroScroll, [0, 1], [1, 1.15]);
  const heroOpacity = useTransform(heroScroll, [0, 0.8], [1, 0]);

  /* Mouse parallax for hero text */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const textX = useTransform(mouseX, [-1, 1], [12, -12]);
  const textY = useTransform(mouseY, [-1, 1], [8, -8]);

  const handleHeroMouseMove = useCallback((e: ReactMouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
    mouseY.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
  }, [mouseX, mouseY]);

  return (
    <main className="overflow-x-hidden">
      {/* Hero */}
      <section ref={heroRef} className="relative h-[100svh] overflow-hidden" onMouseMove={handleHeroMouseMove}>
        <motion.img src={heroConfig.imageUrl || heroBanner} alt="TM Creation hero" style={{ scale: heroScale }} className="absolute inset-0 w-full h-full object-cover origin-center" />
        <div className="absolute inset-0 bg-gradient-to-t from-noir via-noir/30 to-noir/10" />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, transparent 50%, hsl(var(--noir) / 0.5) 100%)" }} />

        <motion.div style={{ opacity: heroOpacity, x: textX, y: textY }} className="relative z-10 h-full flex flex-col items-center justify-center px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, filter: "blur(12px)", scale: 0.92 }}
            animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
            transition={{ duration: 1.4, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative group"
          >
            {/* White logo on dark hero background with creative effects */}
            <div className="relative">
              <img 
                src={logoWhite} 
                alt="TM Creation" 
                className="h-24 md:h-32 w-24 md:w-32 rounded-full object-cover mx-auto transition-all duration-700 group-hover:scale-110 shadow-2xl"
              />
              {/* Beige glow effect */}
              <div className="absolute inset-0 rounded-full blur-3xl bg-brand-beige opacity-0 group-hover:opacity-30 transition-all duration-700" />
              {/* Rotating accent ring */}
              <div className="absolute inset-0 rounded-full border-2 border-brand-beige/20 group-hover:border-brand-beige/50 transition-all duration-700" />
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, filter: "blur(8px)", y: 30 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-light text-ivory tracking-wider mt-8"
          >
            {heroConfig.title}
          </motion.h1>

          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.2, delay: 0.8 }} className="w-24 md:w-32 h-px gradient-gold mt-5 md:mt-6" />

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }}
            className="font-body text-[10px] md:text-sm tracking-[0.4em] uppercase text-ivory/50 mt-4 md:mt-5">
            {lt(heroConfig.tagline)}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.3 }} className="flex flex-col sm:flex-row gap-3 mt-10 md:mt-12">
            <Link to="/about"
              className="shimmer-btn group px-8 md:px-10 py-3.5 border border-gold/30 text-ivory font-body text-[10px] md:text-xs tracking-[0.3em] uppercase hover:bg-gold hover:text-noir transition-all duration-500 flex items-center gap-3">
              {t("home.ourMaison")}
              <ArrowRight size={14} className="transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
            <a href="https://www.instagram.com/tm.creation_" target="_blank" rel="noopener noreferrer"
              className="shimmer-btn group px-8 md:px-10 py-3.5 bg-ivory/5 backdrop-blur-md border border-ivory/10 text-ivory font-body text-[10px] md:text-xs tracking-[0.3em] uppercase hover:bg-ivory hover:text-noir transition-all duration-500 flex items-center justify-center gap-3">
              <Instagram size={14} />
              {t("home.atelier")}
            </a>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
          <span className="font-body text-[8px] md:text-[9px] tracking-[0.3em] uppercase text-ivory/30">{t("home.discover")}</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
            <ChevronDown size={18} className="text-ivory/30" />
          </motion.div>
        </motion.div>
      </section>

      <Marquee />

      {/* ─── L'Atelier — Brand Storytelling Section ─── */}
      <section className="py-20 md:py-32 px-4 md:px-6 bg-background">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="aspect-[4/5] overflow-hidden rounded-sm relative"
            >
              <div className="absolute top-0 left-0 w-20 h-20 z-10 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-[2px] gradient-gold" />
                <div className="absolute top-0 left-0 h-full w-[2px] gradient-gold" />
              </div>
              <img src={atelierImg} alt="TM Creation Atelier" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-noir/20 to-transparent" />
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.15 }}
            >
              <p className="font-body text-[10px] md:text-xs tracking-[0.4em] uppercase text-accent mb-3">
                {t("home.atelierLabel")}
              </p>
              <h2 className="font-display text-3xl md:text-5xl text-foreground mb-6 leading-[1.1]">
                {t("home.atelierTitle")}
              </h2>
              <div className="w-16 h-px gradient-gold mb-8" />

              <p className="font-display text-xl md:text-2xl text-foreground/90 italic leading-relaxed mb-6">
                « {t("home.atelierText1")} »
              </p>

              <p className="font-body text-sm md:text-base text-muted-foreground leading-[1.9] mb-6">
                {t("home.atelierText2")}
              </p>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="font-display text-lg md:text-xl text-accent italic"
              >
                {t("home.atelierText3")}
              </motion.p>

              <Link
                to="/about"
                className="inline-flex items-center gap-3 mt-8 font-body text-xs tracking-[0.2em] uppercase text-foreground hover:text-accent transition-colors duration-300 group"
              >
                {t("home.discoverMaison")}
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-20 md:py-32 px-4 md:px-6 bg-secondary/20">
        <div className="container mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16 md:mb-24">
            <p className="font-body text-[10px] md:text-xs tracking-[0.4em] uppercase text-accent mb-3">{t("home.artOfCouture")}</p>
            <h2 className="font-display text-4xl md:text-6xl text-foreground">{t("home.ourCollections")}</h2>
            <div className="w-16 h-px gradient-gold mx-auto mt-5" />
          </motion.div>

          <div className="space-y-20 md:space-y-32">
            {featured.map((collection, i) => (
              <motion.div key={collection.id} initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: "easeOut" }} viewport={{ once: true, margin: "-100px" }}>
                <Link to={`/collection/${collection.slug}`} className="group block">
                  <div className={`grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center`}>
                    <div className={`md:col-span-7 ${i % 2 === 1 ? "md:order-2" : ""}`}>
                      <div className="aspect-[4/5] md:aspect-[4/5] overflow-hidden rounded-sm relative">
                        <motion.div
                          initial={{ scaleX: 1 }}
                          whileInView={{ scaleX: 0 }}
                          transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
                          viewport={{ once: true }}
                          className="absolute inset-0 z-10 bg-gold/20 origin-left"
                        />
                        <motion.img
                          src={collection.image}
                          alt={collection.name}
                          loading="lazy"
                          className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105"
                          whileInView={{ scale: [1.08, 1] }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5 }}
                        />
                        <div className="absolute inset-0 bg-noir/10 group-hover:bg-noir/0 transition-colors duration-700" />
                        <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6">
                          <span className="inline-flex items-center px-3 py-1.5 bg-noir/60 backdrop-blur-md text-ivory font-body text-[9px] md:text-[10px] tracking-[0.2em] uppercase">
                            {collection.pieceCount} {t("nav.pieces")}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className={`md:col-span-5 ${i % 2 === 1 ? "md:order-1 md:text-right" : ""} px-1 md:px-0`}>
                      <motion.div initial={{ opacity: 0, x: i % 2 === 1 ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }} viewport={{ once: true }}>
                        <div className={`w-10 h-px gradient-gold mb-6 ${i % 2 === 1 ? "md:ml-auto" : ""} hidden md:block`} />
                        <h3 className="font-display text-3xl md:text-5xl lg:text-6xl text-foreground group-hover:text-accent transition-colors duration-500 leading-[1.1]">
                          {collection.name.split("").map((char, ci) => (
                            <motion.span
                              key={ci}
                              initial={{ opacity: 0, y: 20 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: 0.3 + ci * 0.03, duration: 0.4 }}
                              className="inline-block"
                            >
                              {char === " " ? "\u00A0" : char}
                            </motion.span>
                          ))}
                        </h3>
                        <p className="font-body text-xs md:text-sm tracking-[0.2em] uppercase text-muted-foreground mt-2 md:mt-4">{lt(collection.tagline)}</p>
                        <p className={`font-body text-sm text-muted-foreground/80 mt-4 md:mt-6 leading-[1.8] hidden md:block max-w-sm ${i % 2 === 1 ? "md:ml-auto" : ""}`}>{lt(collection.description)}</p>
                        <div className={`mt-6 md:mt-10 ${i % 2 === 1 ? "md:flex md:justify-end" : ""}`}>
                          <span className="inline-flex items-center gap-3 font-body text-xs tracking-[0.2em] uppercase text-foreground group-hover:text-accent transition-all duration-500">
                            {t("home.viewCollection")}
                            <motion.span
                              className="inline-block"
                              whileHover={{ x: 6 }}
                              transition={{ type: "spring", stiffness: 300 }}
                            >
                              <ArrowRight size={14} />
                            </motion.span>
                          </span>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Featured Products ─── */}
      {featuredProducts.length > 0 && (
        <section className="py-20 md:py-28 px-4 md:px-6 bg-background">
          <div className="container mx-auto max-w-6xl">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14 md:mb-20">
              <p className="font-body text-[10px] md:text-xs tracking-[0.4em] uppercase text-accent mb-3">{t("home.featuredLabel")}</p>
              <h2 className="font-display text-3xl md:text-5xl text-foreground">{t("home.featuredTitle")}</h2>
              <div className="w-16 h-px gradient-gold mx-auto mt-5" />
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {featuredProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.6 }}
                >
                  {product.collectionSlug ? (
                    <Link to={`/collection/${product.collectionSlug}`} className="group block">
                      <ProductCard product={product} lt={lt} t={t} />
                    </Link>
                  ) : (
                    <div className="group">
                      <ProductCard product={product} lt={lt} t={t} />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Quote */}
      <section className="relative h-[50svh] md:h-[60svh] overflow-hidden">
        <motion.img src={collectionRamadan} alt="TM Creation" initial={{ scale: 1.1 }} whileInView={{ scale: 1 }} transition={{ duration: 1.5 }} viewport={{ once: true }} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-noir/50" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center px-4">
          <Quote size={48} className="text-gold/20 mb-6" />
          <motion.p initial={{ opacity: 0, filter: "blur(6px)" }} whileInView={{ opacity: 1, filter: "blur(0px)" }} transition={{ duration: 1.2 }} viewport={{ once: true }}
            className="font-display text-2xl md:text-4xl lg:text-5xl text-ivory text-center italic font-light max-w-3xl leading-relaxed text-balance">
            {lt(heroConfig.quote)}
          </motion.p>
        </div>
      </section>

      {/* ─── Brand DNA Section ─── */}
      <section className="py-20 md:py-28 px-4 md:px-6 bg-background">
        <div className="container mx-auto max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14 md:mb-20">
            <p className="font-body text-[10px] md:text-xs tracking-[0.4em] uppercase text-accent mb-3">{t("home.dnaLabel")}</p>
            <h2 className="font-display text-3xl md:text-5xl text-foreground">{t("home.dnaTitle")}</h2>
            <div className="w-16 h-px gradient-gold mx-auto mt-5" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { title: t("home.dna1Title"), desc: t("home.dna1Desc") },
              { title: t("home.dna2Title"), desc: t("home.dna2Desc") },
              { title: t("home.dna3Title"), desc: t("home.dna3Desc") },
              { title: t("home.dna4Title"), desc: t("home.dna4Desc") },
            ].map((item, i) => {
              const Icon = dnaIcons[i];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  whileHover={{ y: -6, transition: { duration: 0.3 } }}
                  className="text-center p-6 md:p-8 rounded-sm bg-secondary/30 hover:bg-secondary/60 hover:shadow-hover-luxury transition-all duration-500 cursor-default"
                >
                  <div className="w-12 h-12 rounded-full border border-accent/20 flex items-center justify-center mx-auto mb-5">
                    <Icon size={20} className="text-accent" />
                  </div>
                  <h3 className="font-display text-lg md:text-xl text-foreground mb-3">{item.title}</h3>
                  <p className="font-body text-xs md:text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* All Collections Grid */}
      <section className="py-20 md:py-28 px-4 md:px-6 bg-secondary/20">
        <div className="container mx-auto">
          <div className="text-center mb-12 md:mb-20">
            <p className="font-body text-[10px] md:text-xs tracking-[0.4em] uppercase text-accent mb-3">{t("home.universe")}</p>
            <h2 className="font-display text-3xl md:text-5xl text-foreground">{t("home.allCollections")}</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-5">
            {allCollections.map((c, i) => (
              <motion.div key={c.id} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.6 }}>
                <Link to={`/collection/${c.slug}`} className="group block">
                  <TiltCard>
                    <div className="aspect-[3/4] overflow-hidden rounded-sm shadow-card relative">
                      <img src={c.image} alt={c.name} loading="lazy" className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-noir/70 via-noir/20 to-transparent group-hover:from-noir/80 transition-all duration-500" />
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 glass flex items-center justify-center">
                        <span className="font-display text-lg text-ivory transform scale-90 group-hover:scale-100 transition-transform duration-500">{c.name}</span>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-3 md:p-5 group-hover:opacity-0 transition-opacity duration-300">
                        <h3 className="font-display text-base md:text-xl text-ivory">{c.name}</h3>
                        <p className="font-body text-[8px] md:text-[10px] tracking-[0.2em] uppercase text-ivory/50 mt-0.5">{lt(c.tagline)}</p>
                      </div>
                    </div>
                  </TiltCard>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Stats */}
      <section className="py-16 md:py-20 px-4 md:px-6 bg-background border-y border-border/30">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { number: 5, suffix: "+", label: t("home.exclusiveCollections") },
              { number: 50, suffix: "+", label: t("home.bespokePieces") },
              { number: 11, suffix: "K+", label: t("home.connaisseurs") },
              { number: 2, suffix: "", label: t("home.ateliers") },
            ].map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.15 }}
                  className="w-12 h-px gradient-gold mx-auto mb-4 origin-left"
                />
                <p className="font-display text-3xl md:text-5xl text-gradient-gold">
                  <CountUp target={stat.number} suffix={stat.suffix} />
                </p>
                <p className="font-body text-[10px] md:text-xs tracking-[0.25em] uppercase text-muted-foreground mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="relative py-24 md:py-36 px-4 md:px-6 overflow-hidden">
        <motion.img src={collectionAmazigh} alt="" initial={{ scale: 1.05 }} whileInView={{ scale: 1 }} transition={{ duration: 1.5 }} viewport={{ once: true }} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-noir/75 backdrop-blur-[2px]" />
        <div className="relative z-10 text-center max-w-2xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <div className="w-14 h-14 rounded-full border border-gold/30 flex items-center justify-center mx-auto mb-5 glow-ring">
              <Instagram size={24} className="text-gold" />
            </div>
            <p className="font-body text-[10px] md:text-xs tracking-[0.4em] uppercase text-gold/80 mb-3">{t("home.ourUniverse")}</p>
            <h2 className="font-display text-4xl md:text-6xl text-ivory mb-4 md:mb-6">@tm.creation_</h2>
            <p className="font-body text-sm md:text-base text-ivory/50 mb-10 leading-relaxed max-w-lg mx-auto text-balance">
              {t("home.instagramCta")}
            </p>
            <a href="https://www.instagram.com/tm.creation_" target="_blank" rel="noopener noreferrer"
              className="shimmer-btn group inline-flex items-center gap-3 px-8 md:px-10 py-3.5 border border-gold/40 text-ivory font-body text-[10px] md:text-xs tracking-[0.3em] uppercase hover:bg-gold hover:text-noir hover:border-gold transition-all duration-500">
              {t("home.followInstagram")}
              <ArrowRight size={14} className="transition-transform duration-500 group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default HomePage;
