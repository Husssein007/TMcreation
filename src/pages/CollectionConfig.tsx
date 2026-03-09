import { useState } from "react";
import { useStore } from "@/context/StoreContext";
import { useLang, useLocalizedText } from "@/context/LanguageContext";
import { Collection } from "@/data/collections";
import { Pencil, Trash2, Plus, Save, ArrowLeft, GripVertical, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

const CollectionConfig = () => {
  const { collections, setCollections } = useStore();
  const { lang } = useLang();
  const lt = useLocalizedText();
  const [editing, setEditing] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Collection>>({});

  const startEdit = (collection: Collection) => {
    setEditing(collection.id);
    setEditForm({ ...collection });
  };

  const saveEdit = () => {
    if (!editing) return;
    setCollections((prev) =>
      prev.map((c) => (c.id === editing ? { ...c, ...editForm } as Collection : c))
    );
    setEditing(null);
    setEditForm({});
    toast.success("Collection updated successfully");
  };

  const cancelEdit = () => { setEditing(null); setEditForm({}); };

  const deleteCollection = (id: string) => {
    setCollections((prev) => prev.filter((c) => c.id !== id));
    toast.success("Collection deleted");
  };

  const addCollection = () => {
    const newId = Date.now().toString();
    const newCollection: Collection = {
      id: newId, slug: `new-collection-${newId}`, name: "New Collection",
      tagline: { fr: "Votre slogan ici", en: "Your tagline here" },
      description: { fr: "Décrivez cette collection...", en: "Describe this collection..." },
      image: "", backgroundColor: "#1a1a1a", textColor: "light",
      galleryImages: [],
      sections: [
        { id: "s1", type: "hero", title: "New Collection", subtitle: "Your tagline" },
        { id: "s2", type: "text-block", title: "The Story", description: { fr: "Racontez l'histoire...", en: "Tell the story..." } },
      ],
      featured: false, pieceCount: 0,
    };
    setCollections((prev) => [...prev, newCollection]);
    startEdit(newCollection);
    toast.success("New collection added");
  };

  const toggleFeatured = (id: string) => {
    setCollections((prev) => prev.map((c) => (c.id === id ? { ...c, featured: !c.featured } : c)));
  };

  const updateBilingualField = (field: "tagline" | "description", value: string) => {
    const current = editForm[field] || { fr: "", en: "" };
    setEditForm({ ...editForm, [field]: { ...current, [lang]: value } });
  };

  return (
    <main className="pt-16 md:pt-24 min-h-screen bg-background">
      <div className="container mx-auto px-4 md:px-6 py-8 md:py-12 max-w-5xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 md:mb-12">
          <div>
            <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground font-body text-xs tracking-wider uppercase mb-3 md:mb-4">
              <ArrowLeft size={14} /> Back to site
            </Link>
            <h1 className="font-display text-3xl md:text-4xl text-foreground">Collection Manager</h1>
            <p className="font-body text-xs md:text-sm text-muted-foreground mt-1 md:mt-2">Configure your collections, backgrounds, and sections</p>
          </div>
          <button onClick={addCollection}
            className="flex items-center gap-2 px-4 md:px-5 py-2.5 bg-foreground text-background font-body text-xs tracking-[0.15em] uppercase hover:opacity-90 transition-opacity">
            <Plus size={14} /> Add
          </button>
        </div>

        <div className="space-y-3 md:space-y-4">
          {collections.map((collection) => (
            <div key={collection.id} className="border border-border rounded-sm bg-card overflow-hidden">
              {editing === collection.id ? (
                <div className="p-4 md:p-6 space-y-4 md:space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                    <div>
                      <label className="font-body text-[10px] md:text-xs tracking-wider uppercase text-muted-foreground mb-1.5 block">Name</label>
                      <input value={editForm.name || ""} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                        className="w-full px-3 md:px-4 py-2.5 border border-border bg-background text-foreground font-body text-sm rounded-sm focus:outline-none focus:border-accent" />
                    </div>
                    <div>
                      <label className="font-body text-[10px] md:text-xs tracking-wider uppercase text-muted-foreground mb-1.5 block">Slug</label>
                      <input value={editForm.slug || ""} onChange={(e) => setEditForm({ ...editForm, slug: e.target.value })}
                        className="w-full px-3 md:px-4 py-2.5 border border-border bg-background text-foreground font-body text-sm rounded-sm focus:outline-none focus:border-accent" />
                    </div>
                    <div>
                      <label className="font-body text-[10px] md:text-xs tracking-wider uppercase text-muted-foreground mb-1.5 block">Tagline ({lang.toUpperCase()})</label>
                      <input value={editForm.tagline?.[lang] || ""} onChange={(e) => updateBilingualField("tagline", e.target.value)}
                        className="w-full px-3 md:px-4 py-2.5 border border-border bg-background text-foreground font-body text-sm rounded-sm focus:outline-none focus:border-accent" />
                    </div>
                    <div>
                      <label className="font-body text-[10px] md:text-xs tracking-wider uppercase text-muted-foreground mb-1.5 block">Background Color</label>
                      <div className="flex items-center gap-3">
                        <input type="color" value={editForm.backgroundColor || "#1a1a1a"} onChange={(e) => setEditForm({ ...editForm, backgroundColor: e.target.value })}
                          className="w-10 h-10 rounded-sm cursor-pointer border border-border" />
                        <input value={editForm.backgroundColor || ""} onChange={(e) => setEditForm({ ...editForm, backgroundColor: e.target.value })}
                          className="flex-1 px-3 md:px-4 py-2.5 border border-border bg-background text-foreground font-body text-sm rounded-sm focus:outline-none focus:border-accent" />
                      </div>
                    </div>
                    <div>
                      <label className="font-body text-[10px] md:text-xs tracking-wider uppercase text-muted-foreground mb-1.5 block">Piece Count</label>
                      <input type="number" value={editForm.pieceCount || 0} onChange={(e) => setEditForm({ ...editForm, pieceCount: parseInt(e.target.value) || 0 })}
                        className="w-full px-3 md:px-4 py-2.5 border border-border bg-background text-foreground font-body text-sm rounded-sm focus:outline-none focus:border-accent" />
                    </div>
                  </div>

                  <div>
                    <label className="font-body text-[10px] md:text-xs tracking-wider uppercase text-muted-foreground mb-1.5 block">Description ({lang.toUpperCase()})</label>
                    <textarea value={editForm.description?.[lang] || ""} onChange={(e) => updateBilingualField("description", e.target.value)} rows={3}
                      className="w-full px-3 md:px-4 py-2.5 border border-border bg-background text-foreground font-body text-sm rounded-sm focus:outline-none focus:border-accent resize-none" />
                  </div>

                  <div>
                    <label className="font-body text-[10px] md:text-xs tracking-wider uppercase text-muted-foreground mb-1.5 block">Text Color</label>
                    <div className="flex gap-3">
                      {(["light", "dark"] as const).map((tc) => (
                        <button key={tc} onClick={() => setEditForm({ ...editForm, textColor: tc })}
                          className={`px-4 py-2 border text-xs font-body tracking-wider uppercase transition-all ${editForm.textColor === tc ? "bg-foreground text-background border-foreground" : "border-border text-foreground"}`}>
                          {tc} Text
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="font-body text-[10px] md:text-xs tracking-wider uppercase text-muted-foreground mb-3 block">Sections</label>
                    <div className="space-y-2">
                      {editForm.sections?.map((section, idx) => (
                        <div key={section.id} className="flex items-center gap-2 md:gap-3 p-2 md:p-3 border border-border/50 rounded-sm bg-background">
                          <GripVertical size={14} className="text-muted-foreground hidden sm:block" />
                          <span className="font-body text-[10px] md:text-xs tracking-wider uppercase text-accent min-w-[70px] md:min-w-[100px]">{section.type}</span>
                          <span className="font-body text-xs md:text-sm text-foreground flex-1 truncate">{section.title || (section.description ? section.description[lang]?.slice(0, 50) : "")}</span>
                          <button onClick={() => setEditForm({ ...editForm, sections: editForm.sections?.filter((_, i) => i !== idx) })}
                            className="text-muted-foreground hover:text-destructive transition-colors"><Trash2 size={14} /></button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="h-24 md:h-32 rounded-sm overflow-hidden relative" style={{ backgroundColor: editForm.backgroundColor }}>
                    {editForm.image && <img src={editForm.image} alt="Preview" className="absolute inset-0 w-full h-full object-cover opacity-50" />}
                    <div className="relative z-10 h-full flex items-center justify-center">
                      <p className={`font-display text-2xl md:text-3xl ${editForm.textColor === "light" ? "text-ivory" : "text-noir"}`}>{editForm.name}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <button onClick={saveEdit}
                      className="flex items-center gap-2 px-4 md:px-5 py-2.5 bg-accent text-accent-foreground font-body text-xs tracking-[0.15em] uppercase hover:opacity-90 transition-opacity">
                      <Save size={14} /> Save
                    </button>
                    <button onClick={cancelEdit}
                      className="px-4 md:px-5 py-2.5 border border-border text-foreground font-body text-xs tracking-[0.15em] uppercase hover:bg-secondary transition-colors">
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3 md:gap-4 p-3 md:p-4">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-sm overflow-hidden flex-shrink-0 relative" style={{ backgroundColor: collection.backgroundColor }}>
                    {collection.image && <img src={collection.image} alt={collection.name} className="w-full h-full object-cover opacity-70" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 md:gap-3">
                      <h3 className="font-display text-lg md:text-xl text-foreground">{collection.name}</h3>
                      {collection.featured && (
                        <span className="px-2 py-0.5 bg-accent/10 text-accent font-body text-[8px] md:text-[9px] tracking-[0.2em] uppercase">Featured</span>
                      )}
                    </div>
                    <p className="font-body text-[10px] md:text-xs text-muted-foreground truncate">{lt(collection.tagline)} · {collection.pieceCount} pieces · /{collection.slug}</p>
                  </div>
                  <div className="flex items-center gap-1 md:gap-2 flex-shrink-0">
                    <button onClick={() => toggleFeatured(collection.id)} className="p-1.5 md:p-2 text-muted-foreground hover:text-accent transition-colors" title="Toggle featured"><Eye size={15} /></button>
                    <Link to={`/collection/${collection.slug}`} className="p-1.5 md:p-2 text-muted-foreground hover:text-foreground transition-colors" title="Preview"><ArrowLeft size={15} className="rotate-180" /></Link>
                    <button onClick={() => startEdit(collection)} className="p-1.5 md:p-2 text-muted-foreground hover:text-foreground transition-colors"><Pencil size={15} /></button>
                    <button onClick={() => deleteCollection(collection.id)} className="p-1.5 md:p-2 text-muted-foreground hover:text-destructive transition-colors"><Trash2 size={15} /></button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default CollectionConfig;
