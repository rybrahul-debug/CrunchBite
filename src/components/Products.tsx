import { useState } from "react";
import { products, categories, Category } from "@/data/products";
import { ProductCard } from "./ProductCard";

export const Products = () => {
  const [active, setActive] = useState<Category | "All">("All");
  const list = active === "All" ? products : products.filter(p => p.category === active);

  return (
    <section id="products" className="py-20 sm:py-28">
      <div className="container-x mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="pill bg-secondary text-secondary-foreground mb-4">Our snacks</span>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.95]">
              Pick your <span className="text-fire">flavor</span><br />obsession.
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md">From fiery chips to clean-protein bars, every CrunchBite is engineered for big flavor and zero regret.</p>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-3 mb-8 -mx-1 px-1 snap-x">
          {(["All", ...categories] as const).map(c => (
            <button key={c} onClick={() => setActive(c as any)}
              className={`shrink-0 snap-start rounded-full px-5 py-2.5 text-sm font-bold border-2 transition-all ${
                active === c
                  ? "bg-foreground text-background border-foreground shadow-pop"
                  : "bg-card text-foreground border-border hover:border-foreground"
              }`}>
              {c}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
          {list.map(p => <ProductCard key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  );
};
