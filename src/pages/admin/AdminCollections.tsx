import { useStore } from "@/context/StoreContext";
import { useLocalizedText } from "@/context/LanguageContext";
import { Link } from "react-router-dom";
import { Plus, Pencil, Trash2, Eye, Layers } from "lucide-react";
import { Collection } from "@/data/collections";
import { toast } from "sonner";
import { motion } from "framer-motion";

const AdminCollections = () => {
  const { collections, addCollection, deleteCollection } = useStore();
  const lt = useLocalizedText();

  const handleAddCollection = async () => {
    const newId = crypto.randomUUID();
    const newCollection: Collection = {
      id: newId,
      slug: `new-collection-${Date.now()}`,
      name: "New Collection",
      tagline: { fr: "Votre slogan ici", en: "Your tagline here" },
      description: { fr: "Décrivez cette collection...", en: "Describe this collection..." },
      image: "",
      galleryImages: [],
      backgroundColor: "#1a1a1a",
      textColor: "light",
      sections: [
        { id: "s1", type: "hero", title: "New Collection", subtitle: "Your tagline" },
        { id: "s2", type: "text-block", title: "The Story", description: { fr: "Racontez l'histoire...", en: "Tell the story..." } },
        { id: "s3", type: "image-grid", title: "The Pieces" },
      ],
      featured: false,
      pieceCount: 0,
    };
    
    try {
      await addCollection(newCollection);
      toast.success("New collection created");
    } catch (error) {
      toast.error("Failed to create collection");
    }
  };

  const handleDeleteCollection = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    
    try {
      await deleteCollection(id);
      toast.success(`"${name}" deleted`);
    } catch (error) {
      toast.error("Failed to delete collection");
    }
  };

  return (
    <div className="p-6 md:p-10 max-w-5xl">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="font-display text-3xl text-foreground">Collections</h1>
          <p className="font-body text-sm text-muted-foreground mt-2">
            {collections.length} collections total
          </p>
          <div className="w-16 h-px gradient-gold mt-4" />
        </div>
        <button
          onClick={handleAddCollection}
          className="flex items-center gap-2 px-5 py-3 bg-accent text-accent-foreground font-body text-xs tracking-[0.15em] uppercase hover:opacity-90 transition-opacity rounded-sm"
        >
          <Plus size={14} />
          Add Collection
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {collections.map((collection, i) => (
          <motion.div
            key={collection.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-card border border-border rounded-sm overflow-hidden group hover:border-accent/30 transition-colors"
          >
            {/* Preview */}
            <div
              className="aspect-[16/9] relative overflow-hidden"
              style={{ backgroundColor: collection.backgroundColor }}
            >
              {collection.image && (
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-70 transition-opacity duration-500 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-noir/60 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3">
                <p className="font-display text-lg text-ivory">{collection.name}</p>
                <p className="font-body text-[10px] text-ivory/60 tracking-wider">{lt(collection.tagline)}</p>
              </div>
              {collection.featured && (
                <span className="absolute top-3 right-3 px-2 py-1 bg-accent/90 text-accent-foreground font-body text-[8px] tracking-[0.2em] uppercase rounded-sm">
                  Featured
                </span>
              )}
            </div>

            {/* Actions */}
            <div className="p-3 flex items-center justify-between">
              <div className="font-body text-[10px] text-muted-foreground">
                {collection.pieceCount} pieces · /{collection.slug}
              </div>
              <div className="flex items-center gap-1">
                <Link
                  to={`/collection/${collection.slug}`}
                  target="_blank"
                  className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                  title="Preview"
                >
                  <Eye size={14} />
                </Link>
                <Link
                  to={`/admin/collections/${collection.id}`}
                  className="p-2 text-muted-foreground hover:text-accent transition-colors"
                  title="Edit"
                >
                  <Pencil size={14} />
                </Link>
                <button
                  onClick={() => handleDeleteCollection(collection.id, collection.name)}
                  className="p-2 text-muted-foreground hover:text-red-400 transition-colors"
                  title="Delete"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AdminCollections;
