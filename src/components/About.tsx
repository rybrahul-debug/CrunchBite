import { Leaf, Heart, Award, Zap } from "lucide-react";

const features = [
  { icon: Leaf, title: "Real ingredients", text: "No artificial colors, no junk fillers. Ever." },
  { icon: Zap, title: "Bold flavor first", text: "Engineered by chefs. Taste-tested by 10K snackers." },
  { icon: Award, title: "Award-winning", text: "Best D2C Snack Brand 2025 — SnackCon Awards." },
  { icon: Heart, title: "Made with love", text: "Small batches, big crunch, family-run since day one." },
];

export const About = () => (
  <section id="about" className="py-20 sm:py-28">
    <div className="container-x mx-auto max-w-7xl">
      <div className="grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <span className="pill bg-accent text-accent-foreground mb-5">Our story</span>
          <h2 className="font-display text-5xl sm:text-6xl leading-[0.95] mb-6">Born in a tiny<br />kitchen. Built<br /><span className="text-fire">for everyone.</span></h2>
          <p className="text-lg text-muted-foreground mb-4">CrunchBite started in 2021 when our founders couldn't find snacks that tasted bold without the artificial baggage.</p>
          <p className="text-muted-foreground">Today we ship 2M+ packs a year — still small-batch, still obsessive about flavor, still committed to clean ingredients you can actually pronounce.</p>
        </div>
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
          {features.map(f => (
            <div key={f.title} className="bg-card rounded-3xl p-6 shadow-card border border-border/60 hover:-translate-y-1 hover:shadow-pop transition-all">
              <div className="w-12 h-12 rounded-2xl bg-gradient-fire grid place-items-center mb-4 shadow-pop">
                <f.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-heading font-bold text-xl mb-1">{f.title}</h3>
              <p className="text-muted-foreground text-sm">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
