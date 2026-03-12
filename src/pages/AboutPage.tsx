import { motion, useScroll, useTransform } from "framer-motion";
import { Instagram, Facebook, Phone, MapPin, Heart, Scissors, Fingerprint, Sparkle, Calendar } from "lucide-react";
import { useRef } from "react";
import foundersImg from "@/assets/founders.jpg";
import atelierImg from "@/assets/about-atelier.jpg";
import logoGreen from "@/assets/logos/tm-logo-green.png";
import Footer from "@/components/Footer";
import { useLang } from "@/context/LanguageContext";

const AboutPage = () => {
  const { t } = useLang();

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroImgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  const foundersRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: foundersScroll } = useScroll({ target: foundersRef, offset: ["start end", "end start"] });
  const foundersImgY = useTransform(foundersScroll, [0, 1], ["-5%", "5%"]);

  return (
    <main>
      {/* Hero */}
      <section ref={heroRef} className="relative h-[60svh] md:h-[70svh] overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: heroImgY }}>
          <img src={atelierImg} alt="TM Creation Atelier" className="w-full h-full object-cover animate-ken-burns" />
        </motion.div>
        <div className="absolute inset-0 bg-noir/60" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="font-body text-[10px] md:text-xs tracking-[0.4em] uppercase text-gold mb-3">{t("about.ourStory")}</motion.p>
          <motion.h1
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="font-display text-4xl md:text-6xl lg:text-7xl font-light text-ivory"
          >
            {t("about.title")}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="font-body text-[10px] md:text-xs tracking-[0.3em] uppercase text-ivory/40 mt-4 flex items-center gap-2"
          >
            <Calendar size={12} />
            {t("about.madeInTunisia")}
          </motion.p>
        </div>
      </section>

      {/* Vision Statement */}
      <section className="py-14 md:py-20 px-4 md:px-6 bg-foreground">
        <div className="container mx-auto max-w-3xl text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="font-body text-[10px] md:text-xs tracking-[0.4em] uppercase text-gold/80 mb-4">{t("about.visionLabel")}</p>
            <h2 className="font-display text-2xl md:text-4xl text-background italic font-light leading-relaxed text-balance">
              « {t("about.visionTitle")} »
            </h2>
            <div className="w-16 h-px gradient-gold mx-auto mt-6" />
            <p className="font-body text-sm md:text-base text-background/50 mt-6 leading-relaxed max-w-xl mx-auto">
              {t("about.visionText")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Founders */}
      <section className="py-16 md:py-28 px-4 md:px-6 bg-background">
        <div className="container mx-auto">
          <div ref={foundersRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center max-w-5xl mx-auto">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="aspect-[4/5] overflow-hidden rounded-sm shadow-luxury relative">
              <div className="absolute top-0 left-0 w-16 h-16 z-10 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-[2px] gradient-gold" />
                <div className="absolute top-0 left-0 h-full w-[2px] gradient-gold" />
              </div>
              <div className="absolute bottom-0 right-0 w-16 h-16 z-10 pointer-events-none">
                <div className="absolute bottom-0 right-0 w-full h-[2px] gradient-gold" />
                <div className="absolute bottom-0 right-0 h-full w-[2px] gradient-gold" />
              </div>
              <motion.div className="w-full h-full" style={{ y: foundersImgY }}>
                <img src={foundersImg} alt="Tareq and Mejda" className="w-full h-full object-cover scale-110" />
              </motion.div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="text-center md:text-left">
              <p className="font-body text-[10px] tracking-[0.3em] uppercase text-accent mb-2">{t("about.theFounders")}</p>
              <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6">Tareq & Mejda</h2>
              <div className="space-y-4 font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                <p>{t("about.foundersText1")}</p>
                <p>{t("about.foundersText2")}</p>
                <p>{t("about.foundersText3")}</p>
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="mt-8 p-4 border border-accent/20 rounded-sm bg-accent/5"
              >
                <p className="font-display text-base md:text-lg text-foreground italic text-center md:text-left">
                  « {t("home.atelierText1")} »
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy / Values */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-secondary/30">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-display text-3xl md:text-4xl text-foreground">{t("about.philosophy")}</h2>
            <div className="w-16 h-px gradient-gold mx-auto mt-5" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {[
              { title: t("about.savoirFaire"), desc: t("about.savoirFaireDesc"), icon: Scissors },
              { title: t("about.exclusivity"), desc: t("about.exclusivityDesc"), icon: Fingerprint },
              { title: t("about.elegance"), desc: t("about.eleganceDesc"), icon: Sparkle },
            ].map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="text-center p-6 rounded-sm bg-background/50 hover:bg-background hover:shadow-hover-luxury transition-all duration-500 cursor-default"
              >
                <div className="w-12 h-12 rounded-full border border-accent/20 flex items-center justify-center mx-auto mb-5">
                  <v.icon size={20} className="text-accent" />
                </div>
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 + i * 0.15 }}
                  className="w-12 h-px gradient-gold mx-auto mb-6 origin-left"
                />
                <h3 className="font-display text-xl md:text-2xl text-foreground mb-3">{v.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Showrooms / Contact */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-background">
        <div className="container mx-auto max-w-3xl text-center">
          <div className="relative inline-block group mb-6">
            <img 
              src={logoGreen} 
              alt="TM Creation" 
              className="h-20 w-20 rounded-full object-cover mx-auto transition-all duration-500 group-hover:scale-105 shadow-lg" 
            />
            <div className="absolute inset-0 rounded-full blur-xl bg-brand-green opacity-0 group-hover:opacity-20 transition-all duration-500" />
            <div className="absolute inset-0 rounded-full border-2 border-brand-green/0 group-hover:border-brand-green/30 transition-all duration-500" />
          </div>
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-3">{t("about.getInTouch")}</h2>
          <p className="font-body text-sm text-muted-foreground mb-10">{t("about.contactSubtitle")}</p>

          {/* Showroom cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-lg mx-auto mb-10">
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="p-5 border border-border rounded-sm hover:border-accent hover:shadow-hover-luxury transition-all duration-300 text-center"
            >
              <MapPin size={18} className="text-accent mx-auto mb-3" />
              <h3 className="font-display text-base text-foreground mb-1">{t("about.showroomTunis")}</h3>
              <p className="font-body text-xs text-muted-foreground">Manzah 8</p>
              <p className="font-body text-[10px] text-muted-foreground/60 mt-1">@lecoindescreateurs_store</p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="p-5 border border-border rounded-sm hover:border-accent hover:shadow-hover-luxury transition-all duration-300 text-center"
            >
              <MapPin size={18} className="text-accent mx-auto mb-3" />
              <h3 className="font-display text-base text-foreground mb-1">{t("about.showroomSfax")}</h3>
              <p className="font-body text-xs text-muted-foreground">Sfax</p>
              <p className="font-body text-[10px] text-muted-foreground/60 mt-1">@nora_concept_store</p>
            </motion.div>
          </div>

          {/* Contact methods */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto mb-10">
            <motion.a
              href="tel:+21655023183"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-3 p-4 border border-border rounded-sm hover:border-accent hover:shadow-hover-luxury transition-all duration-300"
            >
              <Phone size={16} className="text-accent" />
              <span className="font-body text-sm text-foreground">+216 55 023 183</span>
            </motion.a>
            <motion.a
              href="https://www.instagram.com/tm.creation_"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-3 p-4 border border-border rounded-sm hover:border-accent hover:shadow-hover-luxury transition-all duration-300"
            >
              <Instagram size={16} className="text-accent" />
              <span className="font-body text-sm text-foreground">@tm.creation_</span>
            </motion.a>
          </div>

          <div className="flex items-center justify-center gap-5">
            <motion.a
              href="https://www.instagram.com/tm.creation_"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15 }}
              className="text-muted-foreground hover:text-accent transition-colors"
            >
              <Instagram size={22} />
            </motion.a>
            <motion.a
              href="https://www.facebook.com/TMCreation"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15 }}
              className="text-muted-foreground hover:text-accent transition-colors"
            >
              <Facebook size={22} />
            </motion.a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default AboutPage;
