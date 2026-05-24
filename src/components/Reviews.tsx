import { Star, Quote } from "lucide-react";

const reviews = [
  { name: "Maya R.", role: "Snack enthusiast", text: "The Inferno Spicy Chips ruined every other chip for me. I'm on auto-ship now and not even mad about it.", rating: 5 },
  { name: "Devon K.", role: "Marathon runner", text: "Iron Crunch bars are my pre-run fuel. Real flavor, no chalky aftertaste — finally a protein bar I crave.", rating: 5 },
  { name: "Priya S.", role: "Foodie blogger", text: "Royal Masala Namkeen is heritage flavor done right. Crispy, complex, and somehow addictive at 2am.", rating: 5 },
  { name: "Jordan M.", role: "Office snack hero", text: "Ordered the Whole Squad combo for the team. It was demolished in under 24 hours. Reordering weekly now.", rating: 5 },
  { name: "Tasha L.", role: "Mom of three", text: "Finally snacks I feel good giving the kids AND eating myself. The popcorn is dangerously good.", rating: 5 },
];

export const Reviews = () => (
  <section id="reviews" className="py-20 sm:py-28 bg-card/50">
    <div className="container-x mx-auto max-w-7xl">
      <div className="text-center mb-12">
        <span className="pill bg-secondary text-secondary-foreground mb-5">★★★★★ 4.9 from 12,000+</span>
        <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.95]">Real snackers.<br /><span className="text-fire">Real love.</span></h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {reviews.map((r, i) => (
          <div key={i} className={`relative bg-card rounded-3xl p-7 shadow-card border border-border/60 hover:-translate-y-2 hover:shadow-pop transition-all ${i % 3 === 1 ? "lg:translate-y-6" : ""}`}>
            <Quote className="w-10 h-10 text-primary/20 mb-3" />
            <div className="flex gap-0.5 mb-3">
              {Array.from({ length: r.rating }).map((_, j) => <Star key={j} className="w-4 h-4 fill-secondary text-secondary" />)}
            </div>
            <p className="text-foreground/90 mb-5 leading-relaxed">"{r.text}"</p>
            <div className="flex items-center gap-3 pt-4 border-t border-border">
              <div className="w-10 h-10 rounded-full bg-gradient-fire grid place-items-center font-display text-primary-foreground">{r.name[0]}</div>
              <div>
                <div className="font-bold">{r.name}</div>
                <div className="text-xs text-muted-foreground">{r.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
