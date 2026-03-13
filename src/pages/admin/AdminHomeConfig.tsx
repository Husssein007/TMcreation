import { useState } from "react";
import { useStore } from "@/context/StoreContext";
import { useLang } from "@/context/LanguageContext";
import { Save, GripVertical, Star, StarOff, ArrowUp, ArrowDown, Image, Type } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import ImageUpload from "@/components/admin/ImageUpload";
import { supabase } from "@/lib/supabase";

const AdminHomeConfig = () => {
  const { collections, setCollections, heroConfig, setHeroConfig, saveHeroConfig } = useStore();
  const { lang } = useLang();

  const [heroForm, setHeroForm] = useState({ ...heroConfig });
  const [orderedCollections, setOrderedCollections] = useState(() =>
    [...collections].sort((a, b) => {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return 0;
    })
  );

  const saveHero = async () => {
    try {
      await saveHeroConfig(heroForm);
      toast.success("Hero section updated");
    } catch (error) {
      toast.error("Failed to save hero section");
    }
  };

  const moveCollection = (index: number, direction: "up" | "down") => {
    const newOrder = [...orderedCollections];
    const swapIdx = direction === "up" ? index - 1 : index + 1;
    if (swapIdx < 0 || swapIdx >= newOrder.length) return;
    [newOrder[index], newOrder[swapIdx]] = [newOrder[swapIdx], newOrder[index]];
    setOrderedCollections(newOrder);
    setCollections(newOrder);
  };

  const toggleFeatured = async (id: string) => {
    const updated = orderedCollections.map((c) =>
      c.id === id ? { ...c, featured: !c.featured } : c
    );
    setOrderedCollections(updated);
    setCollections(updated);
    
    // Update in Supabase
    const collection = updated.find(c => c.id === id);
    if (collection) {
      try {
        const { error } = await supabase
          .from('collections')
          .update({ featured: collection.featured })
          .eq('id', id);
        
        if (error) throw error;
        toast.success("Collection updated");
      } catch (error) {
        console.error('Error updating collection:', error);
        toast.error("Failed to update collection");
      }
    }
  };

  return (
    <div className="p-6 md:p-10 max-w-4xl">
      <div className="mb-10">
        <h1 className="font-display text-3xl text-foreground">Home Page Configuration</h1>
        <p className="font-body text-sm text-muted-foreground mt-2">
          Manage the hero section and collection display order
        </p>
        <div className="w-16 h-px gradient-gold mt-4" />
      </div>

      {/* Hero Section Config */}
      <motion.section
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card border border-border rounded-sm p-6 mb-8"
      >
        <div className="flex items-center gap-2 mb-6">
          <Image size={18} className="text-accent" />
          <h2 className="font-display text-xl text-foreground">Hero Section</h2>
        </div>

        <div className="space-y-5">
          <div>
            <label className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2 block">
              Title
            </label>
            <input
              value={heroForm.title}
              onChange={(e) => setHeroForm({ ...heroForm, title: e.target.value })}
              className="w-full px-4 py-3 border border-border bg-background text-foreground font-body text-sm rounded-sm focus:outline-none focus:border-accent transition-colors"
            />
          </div>

          <div>
            <label className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2 block">
              Tagline ({lang.toUpperCase()})
            </label>
            <input
              value={heroForm.tagline[lang]}
              onChange={(e) =>
                setHeroForm({ ...heroForm, tagline: { ...heroForm.tagline, [lang]: e.target.value } })
              }
              className="w-full px-4 py-3 border border-border bg-background text-foreground font-body text-sm rounded-sm focus:outline-none focus:border-accent transition-colors"
            />
          </div>

          <div>
            <label className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2 block">
              Quote ({lang.toUpperCase()})
            </label>
            <textarea
              value={heroForm.quote[lang]}
              onChange={(e) =>
                setHeroForm({ ...heroForm, quote: { ...heroForm.quote, [lang]: e.target.value } })
              }
              rows={2}
              className="w-full px-4 py-3 border border-border bg-background text-foreground font-body text-sm rounded-sm focus:outline-none focus:border-accent transition-colors resize-none"
            />
          </div>

          <ImageUpload
            label="Hero Background Image"
            value={heroForm.imageUrl}
            onChange={(url) => setHeroForm({ ...heroForm, imageUrl: url })}
            recommendedWidth={1920}
            recommendedHeight={1080}
            aspectRatio="16/9"
            hint="Full-screen background image. Use a high-resolution photo (1920×1080 or larger) for best results."
          />

          <button
            onClick={saveHero}
            className="flex items-center gap-2 px-5 py-3 bg-accent text-accent-foreground font-body text-xs tracking-[0.15em] uppercase hover:opacity-90 transition-opacity rounded-sm"
          >
            <Save size={14} />
            Save Hero
          </button>
        </div>
      </motion.section>

      {/* Collection Order & Featured */}
      <motion.section
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card border border-border rounded-sm p-6"
      >
        <div className="flex items-center gap-2 mb-6">
          <Type size={18} className="text-accent" />
          <h2 className="font-display text-xl text-foreground">Collection Order & Featured</h2>
        </div>
        <p className="font-body text-xs text-muted-foreground mb-6">
          Reorder collections and toggle which ones appear as featured on the home page.
          Featured collections appear in the main showcase section.
        </p>

        <div className="space-y-2">
          {orderedCollections.map((collection, index) => (
            <div
              key={collection.id}
              className={`flex items-center gap-3 p-3 rounded-sm border transition-colors ${
                collection.featured
                  ? "border-accent/30 bg-accent/5"
                  : "border-border bg-background"
              }`}
            >
              <GripVertical size={14} className="text-muted-foreground" />

              <div className="w-10 h-10 rounded-sm overflow-hidden flex-shrink-0" style={{ backgroundColor: collection.backgroundColor }}>
                {collection.image && (
                  <img src={collection.image} alt={collection.name} className="w-full h-full object-cover opacity-70" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-display text-sm text-foreground">{collection.name}</p>
                <p className="font-body text-[10px] text-muted-foreground">
                  {collection.pieceCount} pieces
                  {collection.featured && (
                    <span className="ml-2 text-accent">· Featured</span>
                  )}
                </p>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => moveCollection(index, "up")}
                  disabled={index === 0}
                  className="p-1.5 text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors"
                >
                  <ArrowUp size={14} />
                </button>
                <button
                  onClick={() => moveCollection(index, "down")}
                  disabled={index === orderedCollections.length - 1}
                  className="p-1.5 text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors"
                >
                  <ArrowDown size={14} />
                </button>
                <button
                  onClick={() => toggleFeatured(collection.id)}
                  className={`p-1.5 transition-colors ${
                    collection.featured
                      ? "text-accent hover:text-accent/70"
                      : "text-muted-foreground hover:text-accent"
                  }`}
                  title={collection.featured ? "Remove from featured" : "Add to featured"}
                >
                  {collection.featured ? <Star size={14} fill="currentColor" /> : <StarOff size={14} />}
                </button>
              </div>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
};

export default AdminHomeConfig;
