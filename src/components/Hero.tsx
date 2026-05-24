import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import hero from "@/assets/hero-snacks.jpg";

export const Hero = () => {
  return (
    <section id="home" className="relative pt-32 lg:pt-40 pb-20 overflow-hidden">
      <div className="container-x mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 relative z-10">
            <span className="pill bg-foreground text-background mb-6 animate-fade-up">
              <Sparkles className="w-4 h-4" /> Snack drop #14 — Now live
            </span>
            <h1 className="font-display text-[12vw] sm:text-7xl lg:text-[7.5rem] leading-[0.92] tracking-tight animate-fade-up" style={{ animationDelay: '80ms' }}>
              SNACK<br />
              <span className="text-fire">LOUDER.</span><br />
              LIVE BIGGER.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-md animate-fade-up" style={{ animationDelay: '160ms' }}>
              Bold flavors. Real ingredients. Zero compromise. CrunchBite is the snack obsession your pantry has been waiting for.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 animate-fade-up" style={{ animationDelay: '240ms' }}>
              <Button size="lg" className="bg-gradient-fire shadow-pop rounded-full font-bold text-base h-14 px-7 hover:scale-105 transition-transform" asChild>
                <a href="#products">Shop Now <ArrowRight className="ml-1 w-5 h-5" /></a>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full font-bold text-base h-14 px-7 border-2 border-foreground hover:bg-foreground hover:text-background" asChild>
                <a href="#bestsellers">Explore Snacks</a>
              </Button>
            </div>

            <div className="mt-10 flex items-center gap-8 animate-fade-up" style={{ animationDelay: '320ms' }}>
              <Stat n="2M+" l="Snacks shipped" />
              <div className="w-px h-10 bg-border" />
              <Stat n="4.9★" l="Avg rating" />
              <div className="w-px h-10 bg-border" />
              <Stat n="40+" l="Bold flavors" />
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative aspect-square max-w-xl mx-auto">
              <div className="absolute inset-0 rounded-full bg-gradient-fire blur-3xl opacity-40 spin-slow" />
              <img src={hero} alt="Vibrant explosion of snacks" className="relative rounded-[3rem] shadow-pop object-cover w-full h-full animate-pop-in" />
              <div className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 glass rounded-2xl px-4 py-3 shadow-card float-slow">
                <div className="text-xs text-muted-foreground font-semibold">FREE shipping</div>
                <div className="font-display text-lg">Over $25</div>
              </div>
              <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 glass rounded-2xl px-4 py-3 shadow-card float-slow" style={{ animationDelay: '1.5s' }}>
                <div className="text-xs text-muted-foreground font-semibold">Loved by</div>
                <div className="font-display text-lg">2M+ snackers</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* marquee */}
      <div className="mt-16 sm:mt-24 border-y-2 border-foreground bg-foreground text-background py-4 overflow-hidden">
        <div className="marquee flex gap-12 whitespace-nowrap font-display text-2xl sm:text-3xl">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex gap-12 items-center pr-12">
              {["BOLD FLAVORS", "★", "REAL INGREDIENTS", "★", "ZERO ARTIFICIAL", "★", "BIG CRUNCH", "★", "SHIPPED FRESH", "★"].map((t, j) => (
                <span key={j} className={t === "★" ? "text-primary" : ""}>{t}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Stat = ({ n, l }: { n: string; l: string }) => (
  <div>
    <div className="font-display text-2xl sm:text-3xl">{n}</div>
    <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">{l}</div>
  </div>
);
