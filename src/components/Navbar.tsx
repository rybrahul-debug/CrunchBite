import { useState, useEffect } from "react";
import { Menu, ShoppingBag, Search, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";

const links = [
  { href: "#home", label: "Home" },
  { href: "#products", label: "Products" },
  { href: "#bestsellers", label: "Best Sellers" },
  { href: "#combos", label: "Combos" },
  { href: "#about", label: "About" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export const Navbar = ({ onSearchClick }: { onSearchClick: () => void }) => {
  const { count, setOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-5"}`}>
      <div className={`container-x mx-auto max-w-7xl transition-all duration-500 ${scrolled ? "" : ""}`}>
        <nav className={`flex items-center justify-between rounded-full px-4 sm:px-6 py-3 transition-all duration-500 ${scrolled ? "glass shadow-card" : "bg-transparent"}`}>
          <a href="#home" className="flex items-center gap-2 group">
            <span className="grid place-items-center w-10 h-10 rounded-full bg-gradient-fire text-primary-foreground font-display text-xl shadow-pop group-hover:rotate-12 transition-transform">C</span>
            <span className="font-display text-xl tracking-tight">CrunchBite</span>
          </a>

          <ul className="hidden lg:flex items-center gap-1">
            {links.map(l => (
              <li key={l.href}>
                <a href={l.href} className="relative px-3 py-2 text-sm font-semibold text-foreground/80 hover:text-foreground transition-colors after:content-[''] after:absolute after:left-3 after:right-3 after:bottom-1 after:h-0.5 after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1 sm:gap-2">
            <button onClick={onSearchClick} aria-label="Search" className="p-2.5 rounded-full hover:bg-foreground/5 transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button onClick={() => setOpen(true)} aria-label="Cart" className="relative p-2.5 rounded-full hover:bg-foreground/5 transition-colors">
              <ShoppingBag className="w-5 h-5" />
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 rounded-full bg-accent text-accent-foreground text-[11px] font-bold grid place-items-center animate-pop-in">
                  {count}
                </span>
              )}
            </button>
            <Button variant="default" size="sm" className="hidden sm:inline-flex bg-gradient-fire hover:opacity-90 shadow-pop rounded-full font-bold" asChild>
              <a href="#products">Shop Now</a>
            </Button>
            <button onClick={() => setMobile(!mobile)} aria-label="Menu" className="lg:hidden p-2.5 rounded-full hover:bg-foreground/5">
              {mobile ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {mobile && (
          <div className="lg:hidden mt-3 glass rounded-3xl p-4 animate-fade-up">
            <ul className="flex flex-col gap-1">
              {links.map(l => (
                <li key={l.href}>
                  <a onClick={() => setMobile(false)} href={l.href} className="block px-4 py-3 rounded-2xl font-semibold hover:bg-foreground/5">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
};
