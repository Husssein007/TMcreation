import { useState } from "react";
import { useStore, FeaturedProduct } from "@/context/StoreContext";
import { useLang } from "@/context/LanguageContext";
import { Plus, Trash2, Save, GripVertical, ArrowUp, ArrowDown, Package } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import ImageUpload from "@/components/admin/ImageUpload";

const emptyProduct = (): FeaturedProduct => ({
  id: crypto.randomUUID(),
  name: "",
  description: { fr: "", en: "" },
  image: "",
  collectionSlug: "",
  price: "",
});

const AdminFeaturedProducts = () => {
  const { featuredProducts, saveFeaturedProducts, collections } = useStore();
  const { lang } = useLang();

  const [products, setProducts] = useState<FeaturedProduct[]>([...featuredProducts]);
  const [editingId, setEditingId] = useState<string | null>(null);

  const addProduct = () => {
    const p = emptyProduct();
    setProducts((prev) => [...prev, p]);
    setEditingId(p.id);
  };

  const updateProduct = (id: string, updates: Partial<FeaturedProduct>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  };

  const removeProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    if (editingId === id) setEditingId(null);
    toast.success("Product removed");
  };

  const moveProduct = (index: number, direction: "up" | "down") => {
    const arr = [...products];
    const swapIdx = direction === "up" ? index - 1 : index + 1;
    if (swapIdx < 0 || swapIdx >= arr.length) return;
    [arr[index], arr[swapIdx]] = [arr[swapIdx], arr[index]];
    setProducts(arr);
  };

  const saveAll = async () => {
    try {
      await saveFeaturedProducts(products);
      toast.success("Featured products saved");
    } catch (error) {
      toast.error("Failed to save featured products");
    }
  };

  const editing = products.find((p) => p.id === editingId);

  return (
    <div className="p-6 md:p-10 max-w-5xl">
      <div className="mb-10">
        <h1 className="font-display text-3xl text-foreground">Featured Products</h1>
        <p className="font-body text-sm text-muted-foreground mt-2">
          Manage products highlighted on the homepage
        </p>
        <div className="w-16 h-px gradient-gold mt-4" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product List */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border rounded-sm p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Package size={18} className="text-accent" />
              <h2 className="font-display text-xl text-foreground">Products</h2>
            </div>
            <button
              onClick={addProduct}
              className="flex items-center gap-2 px-4 py-2 bg-accent text-accent-foreground font-body text-xs tracking-[0.15em] uppercase hover:opacity-90 transition-opacity rounded-sm"
            >
              <Plus size={14} />
              Add
            </button>
          </div>

          {products.length === 0 ? (
            <p className="text-center py-12 font-body text-sm text-muted-foreground">
              No featured products yet. Click "Add" to create one.
            </p>
          ) : (
            <div className="space-y-2">
              {products.map((product, index) => (
                <div
                  key={product.id}
                  onClick={() => setEditingId(product.id)}
                  className={`flex items-center gap-3 p-3 rounded-sm border cursor-pointer transition-colors ${
                    editingId === product.id
                      ? "border-accent/40 bg-accent/5"
                      : "border-border bg-background hover:border-border/80"
                  }`}
                >
                  <GripVertical size={14} className="text-muted-foreground flex-shrink-0" />

                  <div className="w-10 h-10 rounded-sm overflow-hidden flex-shrink-0 bg-secondary">
                    {product.image && (
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="font-display text-sm text-foreground truncate">
                      {product.name || "Untitled Product"}
                    </p>
                    {product.price && (
                      <p className="font-body text-[10px] text-accent">{product.price}</p>
                    )}
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={(e) => { e.stopPropagation(); moveProduct(index, "up"); }}
                      disabled={index === 0}
                      className="p-1.5 text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors"
                    >
                      <ArrowUp size={14} />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); moveProduct(index, "down"); }}
                      disabled={index === products.length - 1}
                      className="p-1.5 text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors"
                    >
                      <ArrowDown size={14} />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); removeProduct(product.id); }}
                      className="p-1.5 text-muted-foreground hover:text-red-400 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <button
            onClick={saveAll}
            className="flex items-center gap-2 px-5 py-3 bg-accent text-accent-foreground font-body text-xs tracking-[0.15em] uppercase hover:opacity-90 transition-opacity rounded-sm mt-6 w-full justify-center"
          >
            <Save size={14} />
            Save All Products
          </button>
        </motion.section>

        {/* Edit Panel */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card border border-border rounded-sm p-6"
        >
          {editing ? (
            <div className="space-y-5">
              <h2 className="font-display text-xl text-foreground mb-4">Edit Product</h2>

              <div>
                <label className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2 block">
                  Product Name
                </label>
                <input
                  value={editing.name}
                  onChange={(e) => updateProduct(editing.id, { name: e.target.value })}
                  className="w-full px-4 py-3 border border-border bg-background text-foreground font-body text-sm rounded-sm focus:outline-none focus:border-accent transition-colors"
                  placeholder="e.g. Robe Soltana Dorée"
                />
              </div>

              <div>
                <label className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2 block">
                  Description ({lang.toUpperCase()})
                </label>
                <textarea
                  value={editing.description[lang]}
                  onChange={(e) =>
                    updateProduct(editing.id, {
                      description: { ...editing.description, [lang]: e.target.value },
                    })
                  }
                  rows={3}
                  className="w-full px-4 py-3 border border-border bg-background text-foreground font-body text-sm rounded-sm focus:outline-none focus:border-accent transition-colors resize-none"
                  placeholder="A short description of this piece..."
                />
              </div>

              <div>
                <label className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2 block">
                  Price (optional)
                </label>
                <input
                  value={editing.price || ""}
                  onChange={(e) => updateProduct(editing.id, { price: e.target.value })}
                  className="w-full px-4 py-3 border border-border bg-background text-foreground font-body text-sm rounded-sm focus:outline-none focus:border-accent transition-colors"
                  placeholder="e.g. 450 DT"
                />
              </div>

              <div>
                <label className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2 block">
                  Collection
                </label>
                <select
                  value={editing.collectionSlug}
                  onChange={(e) => updateProduct(editing.id, { collectionSlug: e.target.value })}
                  className="w-full px-4 py-3 border border-border bg-background text-foreground font-body text-sm rounded-sm focus:outline-none focus:border-accent transition-colors"
                >
                  <option value="">— None —</option>
                  {collections.map((c) => (
                    <option key={c.id} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <ImageUpload
                label="Product Image"
                value={editing.image}
                onChange={(url) => updateProduct(editing.id, { image: url })}
                recommendedWidth={800}
                recommendedHeight={1067}
                aspectRatio="3/4"
                hint="Portrait orientation (3:4). Recommended: 800×1067px for best display."
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full py-20 text-center">
              <Package size={40} className="text-muted-foreground/30 mb-4" />
              <p className="font-body text-sm text-muted-foreground">
                Select a product from the list to edit it
              </p>
            </div>
          )}
        </motion.section>
      </div>
    </div>
  );
};

export default AdminFeaturedProducts;
