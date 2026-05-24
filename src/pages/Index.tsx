import { useState } from "react";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Products } from "@/components/Products";
import { BestSellers } from "@/components/BestSellers";
import { Combos } from "@/components/Combos";
import { About } from "@/components/About";
import { Reviews } from "@/components/Reviews";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { SearchDialog } from "@/components/SearchDialog";

const Index = () => {
  const [search, setSearch] = useState(false);
  return (
    <CartProvider>
      <Navbar onSearchClick={() => setSearch(true)} />
      <main>
        <Hero />
        <Products />
        <BestSellers />
        <Combos />
        <About />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <CartDrawer />
      <SearchDialog open={search} onOpenChange={setSearch} />
    </CartProvider>
  );
};

export default Index;
