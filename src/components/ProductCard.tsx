import { Star, Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/data/products";

export const ProductCard = ({ p }: { p: Product }) => {
  const { add } = useCart();
  return (
    <article className="group relative bg-card rounded-3xl p-4 sm:p-5 shadow-card hover:shadow-pop transition-all duration-500 hover:-translate-y-2 border border-border/60">
      {p.badge && (
        <span className="absolute top-5 left-5 z-10 pill bg-accent text-accent-foreground text-xs shadow-pop">{p.badge}</span>
      )}
      <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted mb-4">
        <img src={p.image} alt={p.name} loading="lazy" width={800} height={800}
          className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-3 transition-transform duration-700" />
      </div>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <span className="text-xs font-semibold text-primary uppercase tracking-wider">{p.category}</span>
          <h3 className="font-heading font-bold text-lg leading-tight mt-1 truncate">{p.name}</h3>
          <p className="text-sm text-muted-foreground mt-0.5 truncate">{p.tagline}</p>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-1.5 text-sm">
        <Star className="w-4 h-4 fill-secondary text-secondary" />
        <span className="font-semibold">{p.rating}</span>
        <span className="text-muted-foreground">({p.reviews})</span>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-baseline gap-2">
          <span className="font-display text-xl">${p.price.toFixed(2)}</span>
          {p.oldPrice && <span className="text-sm text-muted-foreground line-through">${p.oldPrice.toFixed(2)}</span>}
        </div>
        <button onClick={() => add(p)} aria-label={`Add ${p.name}`}
          className="grid place-items-center w-11 h-11 rounded-full bg-foreground text-background hover:bg-primary hover:scale-110 hover:rotate-90 transition-all duration-300">
          <Plus className="w-5 h-5" />
        </button>
      </div>
    </article>
  );
};
