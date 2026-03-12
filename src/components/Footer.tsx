import logoWhite from "@/assets/logos/tm-logo-white.png";
import logoBeige from "@/assets/logos/tm-logo-white.png"; // Using white for dark background
import { Instagram, Facebook, Phone, MapPin, Gem } from "lucide-react";
import { Link } from "react-router-dom";
import { useLang } from "@/context/LanguageContext";
import { motion } from "framer-motion";

const Footer = () => {
  const { t } = useLang();

  return (
    <footer className="bg-brand-green relative">
      {/* Brand beige gradient top line */}
      <div className="h-px bg-gradient-to-r from-transparent via-brand-beige to-transparent" />

      <div className="py-12 md:py-16 px-4 md:px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-10">
            <div className="text-center md:text-left">
              {/* White logo on dark background with creative hover effect */}
              <div className="relative inline-block mx-auto md:mx-0 mb-6 group">
                <img 
                  src={logoWhite} 
                  alt="TM Creation" 
                  className="h-14 md:h-16 w-14 md:w-16 rounded-full object-cover transition-all duration-500 group-hover:scale-105"
                />
                {/* Beige glow on hover */}
                <div className="absolute inset-0 rounded-full blur-2xl bg-brand-beige opacity-0 group-hover:opacity-20 transition-all duration-500" />
                {/* Decorative accent ring */}
                <div className="absolute inset-0 rounded-full border-2 border-brand-beige/0 group-hover:border-brand-beige/40 transition-all duration-500" />
              </div>
              <p className="font-body text-xs text-ivory/50 leading-relaxed max-w-xs mx-auto md:mx-0">
                {t("footer.description")}
              </p>
            </div>

            <div className="text-center">
              <p className="font-body text-[10px] tracking-[0.3em] uppercase text-ivory/30 mb-4">{t("footer.navigate")}</p>
              <div className="flex flex-col gap-2">
                <Link to="/" className="underline-slide font-body text-sm text-ivory/60 hover:text-ivory transition-colors inline-flex items-center justify-center">{t("nav.home")}</Link>
                <Link to="/about" className="underline-slide font-body text-sm text-ivory/60 hover:text-ivory transition-colors inline-flex items-center justify-center">{t("nav.about")}</Link>
                <a href="https://www.instagram.com/tm.creation_" target="_blank" rel="noopener noreferrer" className="underline-slide font-body text-sm text-ivory/60 hover:text-ivory transition-colors inline-flex items-center justify-center">Instagram</a>
              </div>
            </div>

            <div className="text-center md:text-right">
              <p className="font-body text-[10px] tracking-[0.3em] uppercase text-ivory/30 mb-4">{t("footer.contact")}</p>
              <div className="flex flex-col gap-2 items-center md:items-end">
                <a href="tel:+21655023183" className="flex items-center gap-2 font-body text-sm text-ivory/60 hover:text-ivory transition-colors">
                  <Phone size={14} /> +216 55 023 183
                </a>
                <div className="flex items-center gap-2 font-body text-sm text-ivory/60">
                  <MapPin size={14} /> Manzah 8, Tunisia
                </div>
                <div className="flex items-center gap-2 font-body text-sm text-ivory/60">
                  <MapPin size={14} /> Sfax — @nora_concept_store
                </div>
                <div className="flex gap-4 mt-3">
                  <motion.a
                    href="https://www.instagram.com/tm.creation_"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.15 }}
                    className="text-ivory/40 hover:text-gold transition-colors"
                  >
                    <Instagram size={18} />
                  </motion.a>
                  <motion.a
                    href="https://www.facebook.com/TMCreation"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.15 }}
                    className="text-ivory/40 hover:text-gold transition-colors"
                  >
                    <Facebook size={18} />
                  </motion.a>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-ivory/10 pt-6 flex flex-col items-center gap-2">
            <div className="flex items-center gap-2">
              <Gem size={12} className="text-gold/60" />
              <p className="font-body text-[10px] tracking-[0.2em] uppercase text-ivory/40">Handcrafted in Tunisia</p>
            </div>
            <p className="font-body text-[10px] tracking-[0.3em] uppercase text-ivory/25">{t("footer.rights")}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
