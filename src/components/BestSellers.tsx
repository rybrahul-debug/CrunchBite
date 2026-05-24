import { Star, Flame } from "lucide-react";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";

export const BestSellers = () => {
  const top = products.filter(p => p.bestSeller);
  const { add } = useCart();
  return (
    <section id="bestsellers" className="py-20 sm:py-28 bg-foreground text-background relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-gradient-fire blur-3xl opacity-30" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-secondary blur-3xl opacity-20" />
      <div className="container-x mx-auto max-w-7xl relative">
        <div className="flex items-center gap-3 mb-3">
          <Flame className="w-6 h-6 text-primary" />
          <span className="text-sm font-bold uppercase tracking-widest text-primary-glow">Top of the charts</span>
        </div>
        <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl mb-12 max-w-3xl">Best sellers fans can't stop reordering.</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {top.map((p, i) => (
            <div key={p.id} className="glass-dark rounded-3xl p-5 hover:bg-foreground/95 hover:-translate-y-2 transition-all duration-500 group">
              <div className="flex items-center justify-between mb-4">
                <span className="font-display text-3xl text-primary-glow">#{i + 1}</span>
                <div className="flex items-center gap-1 text-sm">
                  <Star className="w-4 h-4 fill-secondary text-secondary" /> {p.rating}
                </div>
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden mb-4 bg-background/10">
                <img src={p.image} alt={p.name} loading="lazy" width={800} height={800} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <h3 className="font-heading font-bold text-lg">{p.name}</h3>
              <p className="text-sm text-background/60 mb-4">{p.reviews.toLocaleString()} reviews</p>
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl">${p.price.toFixed(2)}</span>
                <Button onClick={() => add(p)} size="sm" className="rounded-full bg-primary hover:bg-primary-glow text-primary-foreground font-bold">Add</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
