import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useStore } from "@/context/StoreContext";
import { useLang, useLocalizedText } from "@/context/LanguageContext";
import { Menu, X, Instagram, Phone, ArrowRight, MapPin, Minus, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logoBlack from "@/assets/logos/tm-logo-black.png";
import logoWhite from "@/assets/logos/tm-logo-white.png";
import logoGreen from "@/assets/logos/tm-logo-green.png";

const Header = () => {
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activePreview, setActivePreview] = useState<string | null>(null);
  const { collections } = useStore();
  const { t, lang, toggleLang } = useLang();
  const lt = useLocalizedText();
  const location = useLocation();
  const timeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    setCollectionsOpen(false);
    setMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  const handleMouseEnter = () => {
    clearTimeout(timeoutRef.current);
    setCollectionsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setCollectionsOpen(false), 250);
  };

  const previewCollection = activePreview ? collections.find((c) => c.id === activePreview) : collections[0];

  const isHeroRoute = location.pathname === "/" || location.pathname.startsWith("/collection/") || location.pathname === "/about";
  const lightTone = isHeroRoute && !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          lightTone
            ? "bg-noir/65 backdrop-blur-xl border-b border-ivory/20 shadow-[0_10px_30px_-20px_hsl(var(--noir)/0.8)]"
            : "bg-background/95 backdrop-blur-xl border-b border-border/50 shadow-sm"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between h-14 md:h-[74px]">
          {/* Logo - Creative display based on background */}
          <Link to="/" className="flex items-center gap-3 group relative">
            <div className="relative">
              {/* Logo with smooth transition between light/dark versions */}
              <img 
                src={lightTone ? logoWhite : logoGreen} 
                alt="TM Creation" 
                className="h-10 md:h-12 w-10 md:w-12 rounded-full object-cover transition-all duration-500 group-hover:scale-105"
              />
              {/* Subtle glow effect on hover */}
              <div className={`absolute inset-0 rounded-full blur-xl opacity-0 group-hover:opacity-30 transition-all duration-500 ${
                lightTone ? "bg-brand-beige" : "bg-brand-green"
              }`} />
            </div>
            {/* Optional text - hidden on mobile for cleaner look */}
            <div className="hidden lg:flex flex-col">
              <span className={`font-brand text-sm tracking-[0.15em] uppercase leading-tight transition-colors ${
                lightTone ? "text-ivory" : "text-brand-green"
              }`}>
                TM Creation
              </span>
              <span className={`font-body text-[8px] tracking-[0.3em] uppercase leading-none transition-colors ${
                lightTone ? "text-brand-beige/80" : "text-brand-green/60"
              }`}>
                {t("nav.subtitle")}
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            <NavItem to="/" label={t("nav.home")} lightTone={lightTone} />

            <div onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} className="relative">
              <button
                className={`px-4 py-2 font-body text-[11px] tracking-[0.2em] uppercase transition-colors relative group ${
                  lightTone ? "text-ivory/85 hover:text-gold" : "text-foreground/80 hover:text-accent"
                }`}
              >
                {t("nav.collections")}
                <motion.span
                  className={`absolute bottom-0 left-4 right-4 h-[1.5px] ${lightTone ? "bg-gold" : "bg-accent"} origin-left`}
                  initial={false}
                  animate={{ scaleX: collectionsOpen ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                />
              </button>
            </div>

            <NavItem to="/about" label={t("nav.about")} lightTone={lightTone} />

            <div className={`w-px h-5 mx-2 ${lightTone ? "bg-ivory/20" : "bg-border"}`} />

            {/* Language Toggle */}
            <button
              onClick={toggleLang}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm font-body text-[10px] tracking-[0.15em] uppercase transition-all duration-300 ${
                lightTone ? "text-ivory/70 hover:text-gold" : "text-foreground/60 hover:text-accent"
              }`}
            >
              <Globe size={14} />
              {lang === "fr" ? "EN" : "FR"}
            </button>

            <a
              href="https://www.instagram.com/tm.creation_"
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 transition-all duration-300 hover:scale-110 ${lightTone ? "text-ivory/70 hover:text-gold" : "text-foreground/60 hover:text-accent"}`}
            >
              <Instagram size={17} />
            </a>
            <a
              href="tel:+21655023183"
              className={`p-2 transition-all duration-300 hover:scale-110 ${lightTone ? "text-ivory/70 hover:text-gold" : "text-foreground/60 hover:text-accent"}`}
            >
              <Phone size={16} />
            </a>
          </nav>

          {/* Mobile menu toggle */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleLang}
              className={`flex items-center gap-1 px-2 py-1 font-body text-[10px] tracking-[0.15em] uppercase ${lightTone ? "text-ivory/70" : "text-foreground/60"}`}
            >
              <Globe size={13} />
              {lang === "fr" ? "EN" : "FR"}
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className={`p-1.5 ${lightTone ? "text-ivory" : "text-foreground"}`}>
              <AnimatePresence mode="wait">
                {mobileMenuOpen ? (
                  <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <X size={22} />
                  </motion.div>
                ) : (
                  <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <Menu size={22} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Collections Mega Menu */}
        <AnimatePresence>
          {collectionsOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="hidden md:block absolute left-0 right-0 bg-background/98 backdrop-blur-2xl border-b border-border/40 shadow-luxury"
            >
              <div className="container mx-auto px-6 py-8">
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-4 lg:col-span-3">
                    <p className="font-body text-[9px] tracking-[0.4em] uppercase text-muted-foreground mb-5 flex items-center gap-2">
                      <Minus size={10} className="text-gold" />
                      {t("nav.ourCollections")}
                    </p>
                    <div className="space-y-1">
                      {collections.map((c, i) => (
                        <motion.div key={c.id} initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05, duration: 0.3 }}>
                          <Link
                            to={`/collection/${c.slug}`}
                            onMouseEnter={() => setActivePreview(c.id)}
                            className={`group flex items-center justify-between px-4 py-3 rounded-sm transition-all duration-300 relative ${
                              activePreview === c.id || (!activePreview && i === 0) ? "bg-secondary" : "hover:bg-secondary/50"
                            }`}
                          >
                            {/* Gold left border accent */}
                            <div className={`absolute left-0 top-2 bottom-2 w-[2px] rounded-full bg-gold transition-opacity duration-300 ${
                              activePreview === c.id || (!activePreview && i === 0) ? "opacity-100" : "opacity-0"
                            }`} />
                            <div>
                              <h3 className="font-display text-lg text-foreground group-hover:text-accent transition-colors">{c.name}</h3>
                              <p className="font-body text-[10px] tracking-wider text-muted-foreground mt-0.5">{lt(c.tagline)}</p>
                            </div>
                            <ArrowRight size={14} className="text-muted-foreground/0 group-hover:text-accent transition-all duration-300 group-hover:translate-x-0.5" style={{ opacity: activePreview === c.id || (!activePreview && i === 0) ? 0.6 : 0 }} />
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-8 lg:col-span-9">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={previewCollection?.id}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.4 }}
                        className="relative aspect-[16/9] overflow-hidden rounded-sm"
                      >
                        {previewCollection && (
                          <>
                            <img
                              src={previewCollection.image}
                              alt={previewCollection.name}
                              className="w-full h-full object-cover animate-ken-burns"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-noir/70 via-noir/30 to-transparent" />
                            <div className="absolute bottom-0 left-0 p-6 md:p-8">
                              <p className="font-body text-[9px] tracking-[0.3em] uppercase text-gold mb-2">{previewCollection.pieceCount} {t("nav.pieces")}</p>
                              <h3 className="font-display text-3xl lg:text-4xl text-ivory mb-1">{previewCollection.name}</h3>
                              <p className="font-body text-xs text-ivory/60 max-w-sm">{lt(previewCollection.description).slice(0, 120)}...</p>
                              <Link to={`/collection/${previewCollection.slug}`} className="inline-flex items-center gap-2 mt-4 font-body text-[10px] tracking-[0.2em] uppercase text-gold hover:text-ivory transition-colors">
                                {t("nav.explore")} <ArrowRight size={12} />
                              </Link>
                            </div>
                          </>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed inset-0 z-40 bg-background"
          >
            <div className="absolute top-0 right-0 w-2/3 h-full opacity-[0.03]">
              <img src={collections[0]?.image} alt="" className="w-full h-full object-cover" />
            </div>

            <div className="relative z-10 h-full overflow-y-auto pt-16 pb-12">
              <nav className="px-6">
                <div className="space-y-1 mt-6">
                  {[{ to: "/", label: t("nav.home") }, { to: "/about", label: t("nav.about") }].map((item, i) => (
                    <motion.div key={item.to} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.1, ease: [0.25, 0.1, 0.25, 1] }}>
                      <Link to={item.to} className="block py-3 font-display text-3xl text-foreground hover:text-accent transition-colors">
                        {item.label}
                      </Link>
                    </motion.div>
                  ))}
                </div>

                <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.35, duration: 0.6 }} className="w-full h-px bg-border my-6 origin-left" />

                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="font-body text-[9px] tracking-[0.4em] uppercase text-accent mb-4 flex items-center gap-2">
                  <Minus size={10} className="text-gold" /> {t("nav.collections")}
                </motion.p>

                {/* Horizontal scroll collection cards */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.45 }}
                  className="flex gap-3 overflow-x-auto pb-4 -mx-6 px-6 snap-x snap-mandatory scrollbar-hide"
                  style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                >
                  {collections.map((c, i) => (
                    <motion.div
                      key={c.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + i * 0.07 }}
                      className="snap-start flex-shrink-0"
                    >
                      <Link to={`/collection/${c.slug}`} className="group block w-[160px]">
                        <div className="aspect-[3/4] overflow-hidden rounded-sm shadow-card relative">
                          <img
                            src={c.image}
                            alt={c.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-active:scale-95"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-noir/80 via-noir/20 to-transparent" />
                          <div className="absolute bottom-0 left-0 right-0 p-3">
                            <h3 className="font-display text-base text-ivory">{c.name}</h3>
                            <p className="font-body text-[8px] tracking-[0.2em] uppercase text-ivory/50 mt-0.5">{lt(c.tagline)}</p>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>

                <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.7, duration: 0.6 }} className="w-full h-px bg-border my-6 origin-left" />

                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="space-y-3">
                  <a href="https://www.instagram.com/tm.creation_" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 py-2 group">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                      <Instagram size={16} className="text-accent" />
                    </div>
                    <div>
                      <p className="font-body text-sm text-foreground">@tm.creation_</p>
                      <p className="font-body text-[10px] text-muted-foreground">11K+ {t("nav.followers")}</p>
                    </div>
                  </a>

                  <a href="tel:+21655023183" className="flex items-center gap-3 py-2 group">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                      <Phone size={15} className="text-accent" />
                    </div>
                    <div>
                      <p className="font-body text-sm text-foreground">+216 55 023 183</p>
                      <p className="font-body text-[10px] text-muted-foreground">{t("nav.callUs")}</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-3 py-2">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                      <MapPin size={15} className="text-accent" />
                    </div>
                    <div>
                      <p className="font-body text-sm text-foreground">Manzah 8 & Sfax</p>
                      <p className="font-body text-[10px] text-muted-foreground">{t("nav.visitShowrooms")}</p>
                    </div>
                  </div>
                </motion.div>

                {/* Floating social icons */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="flex items-center justify-center gap-6 mt-10"
                >
                  {[
                    { href: "https://www.instagram.com/tm.creation_", icon: Instagram },
                    { href: "tel:+21655023183", icon: Phone },
                  ].map(({ href, icon: Icon }, i) => (
                    <motion.a
                      key={href}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.3 }}
                      className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent transition-colors"
                    >
                      <Icon size={18} />
                    </motion.a>
                  ))}
                </motion.div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const NavItem = ({ to, label, lightTone }: { to: string; label: string; lightTone: boolean }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={`relative px-4 py-2 font-body text-[11px] tracking-[0.2em] uppercase transition-colors group ${
        lightTone
          ? isActive
            ? "text-gold"
            : "text-ivory/85 hover:text-gold"
          : isActive
            ? "text-accent"
            : "text-foreground/80 hover:text-accent"
      }`}
    >
      {label}
      <span
        className={`absolute bottom-0 left-4 right-4 h-[1.5px] transition-transform duration-300 origin-left ${
          lightTone ? "bg-gold" : "bg-accent"
        } ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
      />
    </Link>
  );
};

export default Header;
