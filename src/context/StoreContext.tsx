import React, { createContext, useContext, useState, ReactNode } from "react";
import { Collection, defaultCollections } from "@/data/collections";

export interface HeroConfig {
  title: string;
  tagline: { fr: string; en: string };
  quote: { fr: string; en: string };
  imageUrl: string;
}

export interface FeaturedProduct {
  id: string;
  name: string;
  description: { fr: string; en: string };
  image: string;
  collectionSlug: string;
  price?: string;
}

const defaultHeroConfig: HeroConfig = {
  title: "TM Creation",
  tagline: {
    fr: "Haute Couture · Sur Mesure · Tunisie",
    en: "Haute Couture · Sur Mesure · Tunisia",
  },
  quote: {
    fr: "« Elle ne suit pas les tendances — elle porte de l'art. »",
    en: '"She doesn\'t follow trends — she wears art."',
  },
  imageUrl: "",
};

interface StoreContextType {
  collections: Collection[];
  setCollections: React.Dispatch<React.SetStateAction<Collection[]>>;
  getCollectionBySlug: (slug: string) => Collection | undefined;
  heroConfig: HeroConfig;
  setHeroConfig: React.Dispatch<React.SetStateAction<HeroConfig>>;
  featuredProducts: FeaturedProduct[];
  setFeaturedProducts: React.Dispatch<React.SetStateAction<FeaturedProduct[]>>;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [collections, setCollections] = useState<Collection[]>(defaultCollections);
  const [heroConfig, setHeroConfig] = useState<HeroConfig>(defaultHeroConfig);
  const [featuredProducts, setFeaturedProducts] = useState<FeaturedProduct[]>([]);
  const getCollectionBySlug = (slug: string) => collections.find((c) => c.slug === slug);

  return (
    <StoreContext.Provider value={{ collections, setCollections, getCollectionBySlug, heroConfig, setHeroConfig, featuredProducts, setFeaturedProducts }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
};
