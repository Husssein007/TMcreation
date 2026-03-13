import collectionAmazigh from "@/assets/collection-amazigh.jpg";
import collectionRamadan from "@/assets/collection-ramadan.jpg";
import collectionEssentials from "@/assets/collection-essentials.jpg";
import collectionSahara from "@/assets/collection-sahara.jpg";
import collectionNuit from "@/assets/collection-nuit.jpg";

export interface CollectionSection {
  id: string;
  type: "hero" | "text-block" | "image-grid" | "quote";
  title?: string;
  subtitle?: string;
  description?: { fr: string; en: string };
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  tagline: { fr: string; en: string };
  description: { fr: string; en: string };
  image: string;
  galleryImages: string[];
  backgroundColor: string;
  textColor: "light" | "dark";
  sections: CollectionSection[];
  featured: boolean;
  pieceCount: number;
}

export const defaultCollections: Collection[] = [
  {
    id: "550e8400-e29b-41d4-a716-446655440001",
    slug: "soltana",
    name: "Soltana",
    tagline: { fr: "La Reine en Vous", en: "The Queen Within" },
    description: {
      fr: "Une collection royale inspirée des traditions nuptiales tunisiennes. Tissus luxueux, broderies dorées et silhouettes majestueuses pour que chaque femme se sente reine.",
      en: "A regal collection inspired by Tunisian bridal traditions. Luxurious fabrics, intricate gold embroidery, and majestic silhouettes designed to make every woman feel like a queen.",
    },
    image: collectionAmazigh,
    galleryImages: [],
    backgroundColor: "#1a1008",
    textColor: "light",
    sections: [
      { id: "s1", type: "hero", title: "Soltana", subtitle: "La Reine en Vous" },
      { id: "s2", type: "text-block", title: "The Story", description: { fr: "Enracinée dans la grandeur de l'héritage nuptial tunisien, la collection Soltana réinvente les tenues de cérémonie traditionnelles pour la femme moderne. Chaque pièce est confectionnée à la main avec une attention méticuleuse aux détails.", en: "Rooted in the grandeur of Tunisian bridal heritage, the Soltana collection reimagines traditional ceremonial wear for the modern woman. Every piece is handcrafted with meticulous attention to detail." } },
      { id: "s3", type: "image-grid", title: "The Collection" },
      { id: "s4", type: "quote", description: { fr: "Chaque femme mérite de se sentir reine — Soltana rend ce moment éternel.", en: "Every woman deserves to feel like royalty — Soltana makes that moment eternal." } },
    ],
    featured: true,
    pieceCount: 12,
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440002",
    slug: "ramadan",
    name: "Ramadan",
    tagline: { fr: "Élégance Lumineuse", en: "Luminous Elegance" },
    description: {
      fr: "Célébrez le mois sacré avec style. Kaftans fluides, abayas brodées et pièces en soie aux tons de pierres précieuses avec des détails dorés. Là où la pudeur rencontre la magnificence.",
      en: "Celebrate the holy month in style. Flowing kaftans, embroidered abayas, and silk pieces in rich jewel tones with intricate gold detailing. Where modesty meets magnificence.",
    },
    image: collectionRamadan,
    galleryImages: [],
    backgroundColor: "#0d0618",
    textColor: "light",
    sections: [
      { id: "s1", type: "hero", title: "Ramadan", subtitle: "Luminous Elegance" },
      { id: "s2", type: "text-block", title: "Sacred Beauty", description: { fr: "Une collection qui célèbre l'élégance de la pudeur. Kaftans fluides, abayas brodées et foulards en soie aux tons de pierres précieuses qui brillent de grâce spirituelle.", en: "A collection that celebrates the elegance of modesty. Flowing kaftans, embroidered abayas, and silk scarves in jewel tones that shimmer with spiritual grace." } },
      { id: "s3", type: "image-grid", title: "The Pieces" },
    ],
    featured: true,
    pieceCount: 8,
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440003",
    slug: "sahara",
    name: "Sahara",
    tagline: { fr: "Rêves du Désert", en: "Desert Dreams" },
    description: {
      fr: "Tons terreux et tissus fluides inspirés par la vaste beauté du Sahara. Une collection où la chaleur du soleil du désert est tissée dans chaque fil.",
      en: "Earth tones and flowing fabrics inspired by the vast beauty of the Sahara. A collection where the warmth of the desert sun is woven into every thread.",
    },
    image: collectionSahara,
    galleryImages: [],
    backgroundColor: "#2a1a0a",
    textColor: "light",
    sections: [
      { id: "s1", type: "hero", title: "Sahara", subtitle: "Desert Dreams" },
      { id: "s2", type: "text-block", title: "The Essence", description: { fr: "Inspirée des teintes chaudes des couchers de soleil du désert et des formes fluides des dunes de sable, cette collection capture la beauté sauvage du Sahara dans chaque pièce.", en: "Drawn from the warm hues of desert sunsets and the flowing forms of sand dunes, this collection captures the untamed beauty of the Sahara in every piece." } },
      { id: "s3", type: "image-grid", title: "Explore" },
    ],
    featured: true,
    pieceCount: 10,
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440004",
    slug: "nuit",
    name: "Nuit",
    tagline: { fr: "Après la Tombée du Jour", en: "After Dark" },
    description: {
      fr: "Le glamour du soir à son apogée. Bleus de minuit, ornements argentés et silhouettes dramatiques pour la femme qui domine la nuit.",
      en: "Evening glamour at its finest. Midnight blues, silver embellishments, and dramatic silhouettes for the woman who owns the night.",
    },
    image: collectionNuit,
    galleryImages: [],
    backgroundColor: "#050a18",
    textColor: "light",
    sections: [
      { id: "s1", type: "hero", title: "Nuit", subtitle: "After Dark" },
      { id: "s2", type: "text-block", title: "The Night", description: { fr: "Quand le soleil se couche, l'élégance s'élève. Cette collection est pour la femme qui domine chaque pièce qu'elle entre, drapée de bleus de minuit et d'argents célestes.", en: "When the sun sets, elegance rises. This collection is for the woman who commands every room she enters, draped in midnight blues and celestial silvers." } },
      { id: "s3", type: "image-grid", title: "The Gowns" },
    ],
    featured: false,
    pieceCount: 6,
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440005",
    slug: "a-la-une",
    name: "À La Une",
    tagline: { fr: "Chic Sans Effort", en: "Effortless Chic" },
    description: {
      fr: "Élégance intemporelle au quotidien. Lignes épurées, tissus luxueux et coupes impeccables pour la femme tunisienne moderne.",
      en: "Timeless everyday elegance. Clean lines, luxurious fabrics, and impeccable tailoring for the modern Tunisian woman.",
    },
    image: collectionEssentials,
    galleryImages: [],
    backgroundColor: "#f5f0eb",
    textColor: "dark",
    sections: [
      { id: "s1", type: "hero", title: "À La Une", subtitle: "Effortless Chic" },
      { id: "s2", type: "text-block", title: "Modern Classics", description: { fr: "La pierre angulaire de toute garde-robe. Des pièces conçues pour transcender les saisons, confectionnées à partir des matériaux les plus fins avec une attention méticuleuse aux détails.", en: "The cornerstone of every wardrobe. Pieces designed to transcend seasons, crafted from the finest materials with meticulous attention to detail." } },
      { id: "s3", type: "image-grid", title: "Discover" },
    ],
    featured: false,
    pieceCount: 15,
  },
];
