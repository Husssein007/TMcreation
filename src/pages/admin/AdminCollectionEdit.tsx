import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useStore } from "@/context/StoreContext";
import { useLang } from "@/context/LanguageContext";
import { Collection, CollectionSection } from "@/data/collections";
import { Save, ArrowLeft, Trash2, Plus, GripVertical, Eye, ImageIcon } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import ImageUpload from "@/components/admin/ImageUpload";

const sectionTypes: CollectionSection["type"][] = ["hero", "text-block", "image-grid", "quote"];

const AdminCollectionEdit = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { collections, updateCollection } = useStore();
  const { lang } = useLang();

  const collection = collections.find((c) => c.id === id);
  const [form, setForm] = useState<Collection | null>(collection ? { ...collection } : null);

  if (!form) {
    return (
      <div className="p-10 text-center">
        <p className="font-display text-2xl text-foreground mb-4">Collection not found</p>
        <Link to="/admin/collections" className="text-accent font-body text-sm hover:underline">
          Back to collections
        </Link>
      </div>
    );
  }

  const updateField = <K extends keyof Collection>(key: K, value: Collection[K]) => {
    setForm({ ...form, [key]: value });
  };

  const updateBilingual = (field: "tagline" | "description", value: string) => {
    updateField(field, { ...form[field], [lang]: value });
  };

  const addSection = (type: CollectionSection["type"]) => {
    const newSection: CollectionSection = {
      id: `s${Date.now()}`,
      type,
      title: type === "quote" ? undefined : `New ${type}`,
      description: type === "text-block" || type === "quote" ? { fr: "", en: "" } : undefined,
    };
    updateField("sections", [...form.sections, newSection]);
  };

  const removeSection = (idx: number) => {
    updateField("sections", form.sections.filter((_, i) => i !== idx));
  };

  const updateSection = (idx: number, updates: Partial<CollectionSection>) => {
    const newSections = [...form.sections];
    newSections[idx] = { ...newSections[idx], ...updates };
    updateField("sections", newSections);
  };

  const updateSectionBilingual = (idx: number, value: string) => {
    const section = form.sections[idx];
    const current = section.description || { fr: "", en: "" };
    updateSection(idx, { description: { ...current, [lang]: value } });
  };

  const updateGalleryImage = (idx: number, url: string) => {
    const newImages = [...form.galleryImages];
    newImages[idx] = url;
    updateField("galleryImages", newImages);
  };

  const addGalleryImage = () => {
    updateField("galleryImages", [...form.galleryImages, ""]);
  };

  const removeGalleryImage = (idx: number) => {
    updateField("galleryImages", form.galleryImages.filter((_, i) => i !== idx));
  };

  const save = async () => {
    try {
      await updateCollection(form.id, form);
      toast.success(`"${form.name}" saved`);
    } catch (error) {
      toast.error("Failed to save collection");
    }
  };

  return (
    <div className="p-6 md:p-10 max-w-4xl">
      {/* Header */}
      <div className="flex items-center gap-4 mb-10">
        <button
          onClick={() => navigate("/admin/collections")}
          className="p-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft size={18} />
        </button>
        <div className="flex-1">
          <h1 className="font-display text-3xl text-foreground">Edit: {form.name}</h1>
          <p className="font-body text-sm text-muted-foreground mt-1">/{form.slug}</p>
        </div>
        <Link
          to={`/collection/${form.slug}`}
          target="_blank"
          className="flex items-center gap-2 px-4 py-2.5 border border-border text-foreground font-body text-xs tracking-[0.15em] uppercase hover:bg-secondary/50 transition-colors rounded-sm"
        >
          <Eye size={14} />
          Preview
        </Link>
        <button
          onClick={save}
          className="flex items-center gap-2 px-5 py-2.5 bg-accent text-accent-foreground font-body text-xs tracking-[0.15em] uppercase hover:opacity-90 transition-opacity rounded-sm"
        >
          <Save size={14} />
          Save
        </button>
      </div>

      <div className="space-y-8">
        {/* Basic Info */}
        <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-card border border-border rounded-sm p-6">
          <h2 className="font-display text-lg text-foreground mb-5">Basic Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2 block">Name</label>
              <input
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
                className="w-full px-4 py-3 border border-border bg-background text-foreground font-body text-sm rounded-sm focus:outline-none focus:border-accent transition-colors"
              />
            </div>
            <div>
              <label className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2 block">Slug</label>
              <input
                value={form.slug}
                onChange={(e) => updateField("slug", e.target.value)}
                className="w-full px-4 py-3 border border-border bg-background text-foreground font-body text-sm rounded-sm focus:outline-none focus:border-accent transition-colors"
              />
            </div>
            <div>
              <label className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2 block">Tagline ({lang.toUpperCase()})</label>
              <input
                value={form.tagline[lang]}
                onChange={(e) => updateBilingual("tagline", e.target.value)}
                className="w-full px-4 py-3 border border-border bg-background text-foreground font-body text-sm rounded-sm focus:outline-none focus:border-accent transition-colors"
              />
            </div>
            <div>
              <label className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2 block">Piece Count</label>
              <input
                type="number"
                value={form.pieceCount}
                onChange={(e) => updateField("pieceCount", parseInt(e.target.value) || 0)}
                className="w-full px-4 py-3 border border-border bg-background text-foreground font-body text-sm rounded-sm focus:outline-none focus:border-accent transition-colors"
              />
            </div>
          </div>

          <div className="mt-5">
            <label className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2 block">Description ({lang.toUpperCase()})</label>
            <textarea
              value={form.description[lang]}
              onChange={(e) => updateBilingual("description", e.target.value)}
              rows={3}
              className="w-full px-4 py-3 border border-border bg-background text-foreground font-body text-sm rounded-sm focus:outline-none focus:border-accent transition-colors resize-none"
            />
          </div>
        </motion.section>

        {/* Appearance + Hero Image */}
        <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="bg-card border border-border rounded-sm p-6">
          <h2 className="font-display text-lg text-foreground mb-5">Appearance</h2>

          <div className="mb-6">
            <ImageUpload
              label="Collection Hero Image"
              value={form.image}
              onChange={(url) => updateField("image", url)}
              recommendedWidth={1200}
              recommendedHeight={1500}
              aspectRatio="4/5"
              hint="This image is used as the collection hero background and featured card. Portrait orientation (4:5) works best. Minimum 1200×1500px recommended."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2 block">Background Color</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={form.backgroundColor}
                  onChange={(e) => updateField("backgroundColor", e.target.value)}
                  className="w-12 h-12 rounded-sm cursor-pointer border border-border"
                />
                <input
                  value={form.backgroundColor}
                  onChange={(e) => updateField("backgroundColor", e.target.value)}
                  className="flex-1 px-4 py-3 border border-border bg-background text-foreground font-body text-sm rounded-sm focus:outline-none focus:border-accent transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2 block">Text Color</label>
              <div className="flex gap-3 mt-1">
                {(["light", "dark"] as const).map((tc) => (
                  <button
                    key={tc}
                    onClick={() => updateField("textColor", tc)}
                    className={`px-5 py-3 border text-xs font-body tracking-wider uppercase rounded-sm transition-all ${
                      form.textColor === tc
                        ? "bg-foreground text-background border-foreground"
                        : "border-border text-foreground hover:bg-secondary/50"
                    }`}
                  >
                    {tc}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Preview */}
          <div className="mt-6 h-28 rounded-sm overflow-hidden relative" style={{ backgroundColor: form.backgroundColor }}>
            {form.image && <img src={form.image} alt="" className="absolute inset-0 w-full h-full object-cover opacity-40" />}
            <div className="relative z-10 h-full flex flex-col items-center justify-center">
              <p className={`font-display text-2xl ${form.textColor === "light" ? "text-ivory" : "text-noir"}`}>{form.name}</p>
              <p className={`font-body text-xs mt-1 ${form.textColor === "light" ? "text-ivory/60" : "text-noir/60"}`}>{form.tagline[lang]}</p>
            </div>
          </div>
        </motion.section>

        {/* Gallery / Pieces Images */}
        <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="bg-card border border-border rounded-sm p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <ImageIcon size={18} className="text-accent" />
              <h2 className="font-display text-lg text-foreground">Gallery / Pieces</h2>
            </div>
            <button
              onClick={addGalleryImage}
              className="flex items-center gap-1.5 px-3 py-2 bg-accent text-accent-foreground font-body text-[10px] tracking-wider uppercase rounded-sm hover:opacity-90 transition-opacity"
            >
              <Plus size={12} />
              Add Piece
            </button>
          </div>
          <p className="font-body text-xs text-muted-foreground mb-6">
            Upload images for the collection gallery. These appear in the "Pieces" section on the collection page.
          </p>

          {form.galleryImages.length === 0 ? (
            <div className="border-2 border-dashed border-border rounded-sm py-12 text-center">
              <ImageIcon size={24} className="mx-auto text-muted-foreground/40 mb-3" />
              <p className="font-body text-sm text-muted-foreground">No gallery images yet</p>
              <p className="font-body text-[10px] text-muted-foreground/60 mt-1">
                Click "Add Piece" to upload images for this collection
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {form.galleryImages.map((img, idx) => (
                <div key={idx} className="relative">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                      Piece {idx + 1}
                    </span>
                    <button
                      onClick={() => removeGalleryImage(idx)}
                      className="p-1 text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                  <ImageUpload
                    value={img}
                    onChange={(url) => updateGalleryImage(idx, url)}
                    recommendedWidth={800}
                    recommendedHeight={1067}
                    aspectRatio="3/4"
                    hint="Portrait orientation (3:4). Min 800×1067px."
                  />
                </div>
              ))}
            </div>
          )}
        </motion.section>

        {/* Sections */}
        <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-card border border-border rounded-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-lg text-foreground">Page Sections</h2>
            <div className="flex gap-2">
              {sectionTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => addSection(type)}
                  className="flex items-center gap-1.5 px-3 py-2 border border-border text-muted-foreground hover:text-foreground hover:border-accent/30 font-body text-[10px] tracking-wider uppercase rounded-sm transition-colors"
                >
                  <Plus size={12} />
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {form.sections.map((section, idx) => (
              <div key={section.id} className="flex gap-3 p-4 border border-border/50 rounded-sm bg-background">
                <GripVertical size={14} className="text-muted-foreground mt-1 flex-shrink-0" />
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-1 bg-accent/10 text-accent font-body text-[9px] tracking-[0.2em] uppercase rounded-sm">
                      {section.type}
                    </span>
                    {section.title !== undefined && (
                      <input
                        value={section.title || ""}
                        onChange={(e) => updateSection(idx, { title: e.target.value })}
                        placeholder="Section title"
                        className="flex-1 px-3 py-1.5 border border-border bg-background text-foreground font-body text-sm rounded-sm focus:outline-none focus:border-accent transition-colors"
                      />
                    )}
                  </div>
                  {section.description && (
                    <textarea
                      value={section.description[lang]}
                      onChange={(e) => updateSectionBilingual(idx, e.target.value)}
                      rows={2}
                      placeholder={`Content (${lang.toUpperCase()})`}
                      className="w-full px-3 py-2 border border-border bg-background text-foreground font-body text-sm rounded-sm focus:outline-none focus:border-accent transition-colors resize-none"
                    />
                  )}
                </div>
                <button
                  onClick={() => removeSection(idx)}
                  className="p-1.5 text-muted-foreground hover:text-destructive transition-colors flex-shrink-0"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default AdminCollectionEdit;
