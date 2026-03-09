import React, { createContext, useContext, useState, ReactNode, useCallback } from "react";

type Lang = "fr" | "en";

const translations = {
  // Header
  "nav.home": { fr: "Accueil", en: "Home" },
  "nav.collections": { fr: "Collections", en: "Collections" },
  "nav.about": { fr: "À Propos", en: "About" },
  "nav.subtitle": { fr: "Haute Couture · Tunisie", en: "Haute Couture · Tunisia" },
  "nav.ourCollections": { fr: "Nos Collections", en: "Our Collections" },
  "nav.explore": { fr: "Explorer", en: "Explore" },
  "nav.pieces": { fr: "Pièces", en: "Pieces" },
  "nav.callUs": { fr: "Appelez-nous", en: "Call us" },
  "nav.followers": { fr: "abonnés", en: "followers" },
  "nav.visitShowrooms": { fr: "Visiter nos showrooms", en: "Visit our showrooms" },

  // Home
  "home.tagline": { fr: "Haute Couture · Sur Mesure · Tunisie", en: "Haute Couture · Sur Mesure · Tunisia" },
  "home.ourMaison": { fr: "Notre Maison", en: "Our Maison" },
  "home.atelier": { fr: "Atelier", en: "Atelier" },
  "home.discover": { fr: "Découvrir", en: "Discover" },
  "home.artOfCouture": { fr: "L'Art de la Couture", en: "The Art of Couture" },
  "home.ourCollections": { fr: "Nos Collections", en: "Our Collections" },
  "home.viewCollection": { fr: "Voir la Collection", en: "View Collection" },
  "home.quote": { fr: "« Elle ne suit pas les tendances — elle porte de l'art. »", en: '"She doesn\'t follow trends — she wears art."' },
  "home.universe": { fr: "Univers", en: "Universe" },
  "home.allCollections": { fr: "Toutes les Collections", en: "All Collections" },
  "home.exclusiveCollections": { fr: "Collections Exclusives", en: "Exclusive Collections" },
  "home.bespokePieces": { fr: "Pièces Sur Mesure", en: "Bespoke Pieces" },
  "home.connaisseurs": { fr: "Connaisseuses", en: "Connaisseurs" },
  "home.ateliers": { fr: "Showrooms", en: "Showrooms" },
  "home.ourUniverse": { fr: "Notre Univers", en: "Our Universe" },
  "home.instagramCta": {
    fr: "Aperçus exclusifs, moments d'atelier et l'art derrière chaque pièce. Rejoignez 11K+ femmes de distinction.",
    en: "Exclusive previews, atelier moments, and the art behind every piece. Join 11K+ women of distinction.",
  },
  "home.followInstagram": { fr: "Suivre sur Instagram", en: "Follow on Instagram" },
  "home.featuredLabel": { fr: "Sélection", en: "Selection" },
  "home.featuredTitle": { fr: "Pièces à la Une", en: "Featured Pieces" },
  "home.shopNow": { fr: "Découvrir", en: "Discover" },

  // Home — L'Atelier storytelling section
  "home.atelierLabel": { fr: "Notre Atelier", en: "Our Atelier" },
  "home.atelierTitle": { fr: "Créateurs & Acteurs", en: "Creators & Actors" },
  "home.atelierText1": {
    fr: "Chaque pièce est pensée, créée et façonnée dans notre atelier.",
    en: "Every piece is designed, created, and crafted in our atelier.",
  },
  "home.atelierText2": {
    fr: "Fondée le 21 décembre 2024, TM Creation s'est donnée une mission claire : devenir une référence créative dans l'univers de la mode tunisienne moderne. Notre atelier interne est notre plus grand avantage — chaque création naît sous nos mains, du premier croquis jusqu'à la dernière couture.",
    en: "Founded on December 21, 2024, TM Creation set out with a clear mission: to become a creative reference in modern Tunisian fashion. Our in-house atelier is our greatest advantage — every creation is born under our hands, from the first sketch to the final stitch.",
  },
  "home.atelierText3": {
    fr: "Nous ne suivons pas les tendances. Nous les créons.",
    en: "We don't follow trends. We create them.",
  },
  "home.discoverMaison": { fr: "Découvrir Notre Maison", en: "Discover Our Maison" },

  // Home — Brand DNA
  "home.dnaLabel": { fr: "Notre ADN", en: "Our DNA" },
  "home.dnaTitle": { fr: "Ce Qui Nous Définit", en: "What Defines Us" },
  "home.dna1Title": { fr: "Création Unique", en: "Unique Creation" },
  "home.dna1Desc": {
    fr: "Chaque pièce est une œuvre originale. Jamais de reproduction, jamais de série — seulement des créations pensées pour être uniques.",
    en: "Every piece is an original work. Never reproduced, never mass-produced — only creations designed to be one of a kind.",
  },
  "home.dna2Title": { fr: "Atelier Interne", en: "In-House Atelier" },
  "home.dna2Desc": {
    fr: "De la conception à la réalisation, tout est maîtrisé dans notre atelier. Une production 100% interne qui garantit l'excellence.",
    en: "From design to production, everything is mastered in our atelier. 100% in-house production guaranteeing excellence.",
  },
  "home.dna3Title": { fr: "Pièce Différenciante", en: "Distinctive Pieces" },
  "home.dna3Desc": {
    fr: "Des créations toujours différentes, inspirées par les matières les plus nobles. Chaque collection apporte une nouvelle vision.",
    en: "Creations that are always different, inspired by the finest materials. Each collection brings a new vision.",
  },
  "home.dna4Title": { fr: "Adaptation Rapide", en: "Agile Creativity" },
  "home.dna4Desc": {
    fr: "Notre atelier nous permet de réagir instantanément aux tendances et de créer des pièces qui capturent l'air du temps.",
    en: "Our atelier allows us to react instantly to trends and create pieces that capture the spirit of the moment.",
  },

  // Collection Detail
  "collection.back": { fr: "Retour", en: "Back" },
  "collection.theStory": { fr: "L'Histoire", en: "The Story" },
  "collection.thePieces": { fr: "Les Pièces", en: "The Pieces" },
  "collection.interested": { fr: "Intéressée par cette collection ?", en: "Interested in this collection?" },
  "collection.reachOut": {
    fr: "Contactez-nous sur Instagram ou visitez notre showroom",
    en: "Reach out to us on Instagram or visit our showroom",
  },
  "collection.contactUs": { fr: "Nous Contacter", en: "Contact Us" },
  "collection.notFound": { fr: "Collection Introuvable", en: "Collection Not Found" },
  "collection.returnHome": { fr: "Retour à l'accueil", en: "Return Home" },
  "collection.defaultQuote": {
    fr: "Chaque pièce de {name} raconte une histoire de savoir-faire et de passion.",
    en: "Every piece in {name} tells a story of craftsmanship and passion.",
  },

  // About
  "about.ourStory": { fr: "Notre Histoire", en: "Our Story" },
  "about.title": { fr: "Notre Maison", en: "Our Maison" },
  "about.theFounders": { fr: "Les Fondateurs", en: "The Founders" },
  "about.foundersText1": {
    fr: "TM Creation est née le 21 décembre 2024 de la vision commune de Tareq et Mejda — un couple uni par la passion de créer. Plus qu'une marque, c'est une signature : celle de deux créateurs et acteurs dans le monde de la mode tunisienne.",
    en: "TM Creation was born on December 21, 2024 from the shared vision of Tareq and Mejda — a couple united by the passion to create. More than a brand, it's a signature: that of two creators and actors in the world of Tunisian fashion.",
  },
  "about.foundersText2": {
    fr: "Leur atelier est le cœur battant de la marque. Chaque pièce est pensée, créée et façonnée en interne — des tissus soigneusement sélectionnés auprès des meilleurs fournisseurs, associés à un savoir-faire artisanal qui transforme la matière en art.",
    en: "Their atelier is the beating heart of the brand. Every piece is designed, created, and crafted in-house — hand-selected fabrics from the finest suppliers, paired with artisanal expertise that transforms material into art.",
  },
  "about.foundersText3": {
    fr: "De l'inspiration à la création finale, chaque détail est pensé pour offrir à chaque femme une pièce véritablement unique — jamais reproduite, toujours différente.",
    en: "From inspiration to final creation, every detail is considered to offer each woman a truly unique piece — never reproduced, always different.",
  },
  "about.madeInTunisia": { fr: "Depuis le 21 Décembre 2024 · Tunisie", en: "Since December 21, 2024 · Tunisia" },

  // About — Vision
  "about.visionLabel": { fr: "Notre Vision", en: "Our Vision" },
  "about.visionTitle": { fr: "Créateurs et Acteurs dans le Monde de la Mode", en: "Creators and Actors in the World of Fashion" },
  "about.visionText": {
    fr: "TM Creation ne se contente pas de suivre la mode — nous la façonnons. Notre ambition est de devenir une référence créative, une marque structurée et identifiable qui porte l'artisanat tunisien vers de nouveaux sommets.",
    en: "TM Creation doesn't just follow fashion — we shape it. Our ambition is to become a creative reference, a structured and identifiable brand that elevates Tunisian craftsmanship to new heights.",
  },

  // About — Values (updated to match brief)
  "about.philosophy": { fr: "Notre Philosophie", en: "Our Philosophy" },
  "about.savoirFaire": { fr: "Savoir-Faire Artisanal", en: "Artisanal Savoir-Faire" },
  "about.savoirFaireDesc": {
    fr: "Notre atelier interne est notre plus grand atout. Chaque pièce passe par les mains de nos artisans — de la coupe à la broderie, en passant par les finitions minutieuses. C'est notre garantie d'excellence.",
    en: "Our in-house atelier is our greatest asset. Every piece passes through our artisans' hands — from cutting to embroidery, to meticulous finishing. It's our guarantee of excellence.",
  },
  "about.exclusivity": { fr: "Pièces Uniques", en: "Unique Pieces" },
  "about.exclusivityDesc": {
    fr: "Des créations toujours différentes, jamais reproduites. Chaque femme qui porte TM Creation possède quelque chose de véritablement rare — une pièce qui n'existe qu'une seule fois.",
    en: "Creations that are always different, never reproduced. Every woman who wears TM Creation owns something truly rare — a piece that exists only once.",
  },
  "about.elegance": { fr: "Originalité", en: "Originality" },
  "about.eleganceDesc": {
    fr: "Nous puisons notre inspiration dans les matières les plus nobles et les tendances du moment pour créer des pièces qui ne ressemblent à rien d'autre. L'originalité est notre signature.",
    en: "We draw inspiration from the finest materials and current trends to create pieces unlike anything else. Originality is our signature.",
  },
  "about.getInTouch": { fr: "Visitez Nos Showrooms", en: "Visit Our Showrooms" },
  "about.contactSubtitle": {
    fr: "Découvrez nos créations en personne. Nous vous accueillons dans nos deux points de vente.",
    en: "Discover our creations in person. We welcome you at our two showrooms.",
  },
  "about.showroomTunis": { fr: "Showroom Tunis", en: "Tunis Showroom" },
  "about.showroomSfax": { fr: "Showroom Sfax", en: "Sfax Showroom" },

  // Footer
  "footer.description": {
    fr: "Chaque pièce est pensée, créée et façonnée dans notre atelier. Créations sur mesure pour les femmes qui apprécient l'extraordinaire.",
    en: "Every piece is designed, created, and crafted in our atelier. Bespoke creations for women who appreciate the extraordinary.",
  },
  "footer.navigate": { fr: "Navigation", en: "Navigate" },
  "footer.contact": { fr: "Contact", en: "Contact" },
  "footer.rights": { fr: "© 2025 TM Creation — Tous Droits Réservés", en: "© 2025 TM Creation — All Rights Reserved" },

  // 404
  "notFound.title": { fr: "Page introuvable", en: "Oops! Page not found" },
  "notFound.return": { fr: "Retour à l'accueil", en: "Return to Home" },

  // Marquee
  "marquee.handcrafted": { fr: "Fait Main", en: "Handcrafted" },
  "marquee.elegance": { fr: "Élégance", en: "Elegance" },
  "marquee.unique": { fr: "Pièce Unique", en: "Unique Piece" },
  "marquee.creation": { fr: "Création", en: "Creation" },
  "marquee.atelier": { fr: "Atelier", en: "Atelier" },
} as const;

type TranslationKey = keyof typeof translations;

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: TranslationKey, vars?: Record<string, string>) => string;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const detectLanguage = (): Lang => {
  const stored = localStorage.getItem("tm-lang");
  if (stored === "fr" || stored === "en") return stored;
  const browserLang = navigator.language.slice(0, 2);
  return browserLang === "fr" ? "fr" : "en";
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(detectLanguage);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    localStorage.setItem("tm-lang", l);
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "fr" ? "en" : "fr");
  }, [lang, setLang]);

  const t = useCallback(
    (key: TranslationKey, vars?: Record<string, string>): string => {
      let text: string = translations[key]?.[lang] || key;
      if (vars) {
        Object.entries(vars).forEach(([k, v]) => {
          text = text.replace(`{${k}}`, v);
        });
      }
      return text;
    },
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLang = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
};

/** Pick the correct language string from a bilingual { fr, en } object */
export const useLocalizedText = () => {
  const { lang } = useLang();
  return (text: { fr: string; en: string }) => text[lang];
};
