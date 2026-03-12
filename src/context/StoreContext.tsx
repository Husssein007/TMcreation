import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { Collection, defaultCollections } from "@/data/collections";
import { supabase } from "@/lib/supabase";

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
  loadCollections: () => Promise<void>;
  addCollection: (collection: Collection) => Promise<void>;
  updateCollection: (id: string, updates: Partial<Collection>) => Promise<void>;
  deleteCollection: (id: string) => Promise<void>;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [heroConfig, setHeroConfig] = useState<HeroConfig>(defaultHeroConfig);
  const [featuredProducts, setFeaturedProducts] = useState<FeaturedProduct[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  const getCollectionBySlug = (slug: string) => collections.find((c) => c.slug === slug);

  // Load collections from Supabase
  const loadCollections = async () => {
    try {
      const { data, error } = await supabase
        .from('collections')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      if (data && data.length > 0) {
        // Transform Supabase data to Collection format
        const transformedCollections = data.map((item: any) => ({
          id: item.id,
          slug: item.slug,
          name: item.name,
          tagline: {
            fr: item.tagline_fr || '',
            en: item.tagline_en || ''
          },
          description: {
            fr: item.description_fr || '',
            en: item.description_en || ''
          },
          image: item.image || '',
          galleryImages: item.gallery_images || [],
          backgroundColor: item.background_color || '#1a1008',
          textColor: item.text_color || 'light',
          sections: item.sections || [],
          featured: item.featured || false,
          pieceCount: item.piece_count || 0
        }));
        setCollections(transformedCollections);
      } else {
        // If no data in Supabase, use default collections
        setCollections(defaultCollections);
      }
    } catch (error) {
      console.error('Error loading collections:', error);
      // Fallback to default collections on error
      setCollections(defaultCollections);
    }
  };

  // Add collection to Supabase
  const addCollection = async (collection: Collection) => {
    try {
      const { data, error } = await supabase
        .from('collections')
        .insert([{
          slug: collection.slug,
          name: collection.name,
          tagline_fr: collection.tagline.fr,
          tagline_en: collection.tagline.en,
          description_fr: collection.description.fr,
          description_en: collection.description.en,
          image: collection.image,
          gallery_images: collection.galleryImages,
          background_color: collection.backgroundColor,
          text_color: collection.textColor,
          sections: collection.sections,
          featured: collection.featured,
          piece_count: collection.pieceCount
        }])
        .select();

      if (error) throw error;

      if (data) {
        await loadCollections(); // Reload to get fresh data
      }
    } catch (error) {
      console.error('Error adding collection:', error);
      throw error;
    }
  };

  // Update collection in Supabase
  const updateCollection = async (id: string, updates: Partial<Collection>) => {
    try {
      const updateData: any = {};
      
      if (updates.name) updateData.name = updates.name;
      if (updates.slug) updateData.slug = updates.slug;
      if (updates.tagline) {
        updateData.tagline_fr = updates.tagline.fr;
        updateData.tagline_en = updates.tagline.en;
      }
      if (updates.description) {
        updateData.description_fr = updates.description.fr;
        updateData.description_en = updates.description.en;
      }
      if (updates.image) updateData.image = updates.image;
      if (updates.galleryImages) updateData.gallery_images = updates.galleryImages;
      if (updates.backgroundColor) updateData.background_color = updates.backgroundColor;
      if (updates.textColor) updateData.text_color = updates.textColor;
      if (updates.sections) updateData.sections = updates.sections;
      if (updates.featured !== undefined) updateData.featured = updates.featured;
      if (updates.pieceCount !== undefined) updateData.piece_count = updates.pieceCount;

      const { error } = await supabase
        .from('collections')
        .update(updateData)
        .eq('id', id);

      if (error) throw error;

      await loadCollections(); // Reload to get fresh data
    } catch (error) {
      console.error('Error updating collection:', error);
      throw error;
    }
  };

  // Delete collection from Supabase
  const deleteCollection = async (id: string) => {
    try {
      const { error } = await supabase
        .from('collections')
        .delete()
        .eq('id', id);

      if (error) throw error;

      await loadCollections(); // Reload to get fresh data
    } catch (error) {
      console.error('Error deleting collection:', error);
      throw error;
    }
  };

  // Initialize: Load collections on mount
  useEffect(() => {
    if (!isInitialized) {
      loadCollections();
      setIsInitialized(true);
    }
  }, [isInitialized]);

  return (
    <StoreContext.Provider value={{ 
      collections, 
      setCollections, 
      getCollectionBySlug, 
      heroConfig, 
      setHeroConfig, 
      featuredProducts, 
      setFeaturedProducts,
      loadCollections,
      addCollection,
      updateCollection,
      deleteCollection
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
};
