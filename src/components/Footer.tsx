import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export const Footer = () => {
  const onSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Welcome to the snack squad! Check your inbox for 15% off.");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <footer className="bg-foreground text-background pt-20 pb-8 mt-10">
      <div className="container-x mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-10 pb-14 border-b border-background/10">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 mb-5">
              <span className="grid place-items-center w-11 h-11 rounded-full bg-gradient-fire font-display text-xl shadow-pop">C</span>
              <span className="font-display text-2xl">CrunchBite</span>
            </div>
            <h3 className="font-display text-3xl sm:text-4xl mb-4 leading-tight">Get 15% off your<br />first snack box.</h3>
            <p className="text-background/60 mb-5">Join 50K+ snackers for early drops, recipes, and chaotic flavor news.</p>
            <form onSubmit={onSubscribe} className="flex gap-2">
              <Input required type="email" placeholder="your@email.com" className="h-12 rounded-full bg-background/10 border-background/20 text-background placeholder:text-background/40" />
              <Button type="submit" className="rounded-full bg-gradient-fire font-bold h-12 px-6 shrink-0 hover:scale-105 transition-transform">Subscribe</Button>
            </form>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <FooterCol title="Shop" links={["All Snacks", "Best Sellers", "Combos", "New Arrivals", "Gift Cards"]} />
            <FooterCol title="Company" links={["About", "Sustainability", "Press", "Careers", "Wholesale"]} />
            <FooterCol title="Help" links={["Contact", "Shipping", "Returns", "FAQ", "Track order"]} />
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row gap-4 items-center justify-between text-sm text-background/50">
          <p>© 2026 CrunchBite Foods Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-background">Privacy</a>
            <a href="#" className="hover:text-background">Terms</a>
            <a href="#" className="hover:text-background">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const FooterCol = ({ title, links }: { title: string; links: string[] }) => (
  <div>
    <h4 className="font-display text-base mb-4 text-primary-glow uppercase tracking-wider">{title}</h4>
    <ul className="space-y-2.5">
      {links.map(l => (
        <li key={l}><a href="#" className="text-background/70 hover:text-background hover:translate-x-1 inline-block transition-all">{l}</a></li>
      ))}
    </ul>
  </div>
);
