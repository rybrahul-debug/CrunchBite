import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { Checkout } from "./Checkout";

export const CartDrawer = () => {
  const { items, open, setOpen, setQty, remove, total, count } = useCart();
  const [checkout, setCheckout] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="w-full sm:max-w-md flex flex-col p-0 bg-background">
        <SheetHeader className="p-6 border-b border-border">
          <SheetTitle className="font-display text-2xl flex items-center gap-2">
            <ShoppingBag className="w-6 h-6" /> {checkout ? "Checkout" : `Your Cart (${count})`}
          </SheetTitle>
        </SheetHeader>

        {checkout ? (
          <Checkout onBack={() => setCheckout(false)} onDone={() => { setCheckout(false); setOpen(false); }} />
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="text-center py-16">
                  <div className="w-20 h-20 mx-auto rounded-full bg-muted grid place-items-center mb-4">
                    <ShoppingBag className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="font-display text-xl mb-1">Cart's empty</h3>
                  <p className="text-muted-foreground text-sm">Time to load it up with crunch.</p>
                </div>
              ) : items.map(i => (
                <div key={i.id} className="flex gap-3 bg-card rounded-2xl p-3 border border-border">
                  <img src={i.image} alt={i.name} className="w-20 h-20 rounded-xl object-cover" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold truncate">{i.name}</h4>
                    <p className="text-sm text-muted-foreground">${i.price.toFixed(2)}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <button onClick={() => setQty(i.id, i.qty - 1)} className="w-7 h-7 rounded-full bg-muted grid place-items-center hover:bg-foreground hover:text-background transition-colors"><Minus className="w-3 h-3" /></button>
                      <span className="font-bold w-6 text-center">{i.qty}</span>
                      <button onClick={() => setQty(i.id, i.qty + 1)} className="w-7 h-7 rounded-full bg-muted grid place-items-center hover:bg-foreground hover:text-background transition-colors"><Plus className="w-3 h-3" /></button>
                      <button onClick={() => remove(i.id)} className="ml-auto text-muted-foreground hover:text-destructive transition-colors"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                  <div className="font-display text-lg">${(i.price * i.qty).toFixed(2)}</div>
                </div>
              ))}
            </div>
            {items.length > 0 && (
              <div className="p-6 border-t border-border bg-card space-y-3">
                <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><span className="font-semibold">${total.toFixed(2)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-muted-foreground">Shipping</span><span className="font-semibold">{total > 25 ? "FREE" : "$4.99"}</span></div>
                <div className="flex justify-between text-lg pt-2 border-t border-border"><span className="font-display">Total</span><span className="font-display">${(total + (total > 25 ? 0 : 4.99)).toFixed(2)}</span></div>
                <Button onClick={() => setCheckout(true)} className="w-full h-13 bg-gradient-fire rounded-2xl font-bold text-base shadow-pop hover:scale-[1.02] transition-transform">Checkout</Button>
              </div>
            )}
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};
