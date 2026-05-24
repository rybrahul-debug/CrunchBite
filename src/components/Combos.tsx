import { ArrowRight, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import combo from "@/assets/product-combo.jpg";

export const Combos = () => (
  <section id="combos" className="py-20 sm:py-28">
    <div className="container-x mx-auto max-w-7xl">
      <div className="relative rounded-[2.5rem] bg-gradient-warm p-8 sm:p-12 lg:p-16 overflow-hidden shadow-pop">
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-secondary blur-3xl opacity-50" />
        <div className="grid lg:grid-cols-2 gap-10 items-center relative">
          <div className="text-primary-foreground">
            <span className="pill bg-foreground text-background mb-5"><Gift className="w-4 h-4" /> Combo packs</span>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.95] mb-5">Build your<br />snack stash.</h2>
            <p className="text-lg text-primary-foreground/90 max-w-md mb-8">Mix-and-match curated boxes. Save up to 30% when you buy the squad together.</p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" className="rounded-full bg-foreground text-background hover:bg-foreground/90 font-bold h-14 px-7" asChild>
                <a href="#products">Shop combos <ArrowRight className="ml-1 w-5 h-5" /></a>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary font-bold h-14 px-7 bg-transparent">
                Build your own
              </Button>
            </div>
          </div>
          <div className="relative">
            <img src={combo} alt="Combo box of CrunchBite snacks" loading="lazy" width={800} height={800} className="rounded-[2rem] shadow-pop float-slow" />
          </div>
        </div>
      </div>
    </div>
  </section>
);
