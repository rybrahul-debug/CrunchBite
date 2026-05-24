import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Search } from "lucide-react";
import { useState, useMemo } from "react";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";

export const SearchDialog = ({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) => {
  const [q, setQ] = useState("");
  const { add } = useCart();
  const results = useMemo(() => {
    if (!q.trim()) return products.slice(0, 5);
    const lower = q.toLowerCase();
    return products.filter(p => p.name.toLowerCase().includes(lower) || p.category.toLowerCase().includes(lower) || p.tagline.toLowerCase().includes(lower));
  }, [q]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl p-0 bg-background gap-0 rounded-3xl overflow-hidden">
        <div className="flex items-center gap-3 p-5 border-b border-border">
          <Search className="w-5 h-5 text-muted-foreground" />
          <input autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder="Search snacks, flavors, categories…" className="flex-1 bg-transparent outline-none text-lg placeholder:text-muted-foreground" />
        </div>
        <div className="max-h-96 overflow-y-auto p-3">
          {results.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">No snacks match "{q}"</div>
          ) : results.map(p => (
            <button key={p.id} onClick={() => { add(p); onOpenChange(false); setQ(""); }} className="w-full flex items-center gap-4 p-3 rounded-2xl hover:bg-muted text-left transition-colors">
              <img src={p.image} alt={p.name} className="w-14 h-14 rounded-xl object-cover" />
              <div className="flex-1 min-w-0">
                <div className="font-bold truncate">{p.name}</div>
                <div className="text-sm text-muted-foreground truncate">{p.category} · ${p.price.toFixed(2)}</div>
              </div>
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};
