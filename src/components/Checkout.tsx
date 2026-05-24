import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/context/CartContext";
import { ArrowLeft, Check, CreditCard, Lock } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Checkout = ({ onBack, onDone }: { onBack: () => void; onDone: () => void }) => {
  const { total, clear, items } = useCart();
  const [done, setDone] = useState(false);
  const ship = total > 25 ? 0 : 4.99;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setDone(true);
    setTimeout(() => {
      toast.success("Order placed! Confirmation sent to your inbox.");
      clear();
      onDone();
    }, 1800);
  };

  if (done) return (
    <div className="flex-1 grid place-items-center p-8 text-center">
      <div className="animate-pop-in">
        <div className="w-24 h-24 rounded-full bg-gradient-fire grid place-items-center mx-auto mb-5 shadow-pop">
          <Check className="w-12 h-12 text-primary-foreground" strokeWidth={3} />
        </div>
        <h3 className="font-display text-3xl mb-2">Order placed!</h3>
        <p className="text-muted-foreground">Snacks incoming. Hold tight.</p>
      </div>
    </div>
  );

  return (
    <form onSubmit={submit} className="flex-1 flex flex-col">
      <div className="flex-1 overflow-y-auto p-6 space-y-5">
        <button type="button" onClick={onBack} className="flex items-center gap-1 text-sm font-semibold hover:text-primary"><ArrowLeft className="w-4 h-4" /> Back to cart</button>

        <div>
          <h4 className="font-display text-lg mb-3">Contact</h4>
          <Input required type="email" placeholder="Email address" className="h-12 rounded-2xl" />
        </div>

        <div>
          <h4 className="font-display text-lg mb-3">Shipping</h4>
          <div className="space-y-3">
            <Input required placeholder="Full name" className="h-12 rounded-2xl" />
            <Input required placeholder="Street address" className="h-12 rounded-2xl" />
            <div className="grid grid-cols-3 gap-2">
              <Input required placeholder="City" className="h-12 rounded-2xl" />
              <Input required placeholder="State" className="h-12 rounded-2xl" />
              <Input required placeholder="ZIP" className="h-12 rounded-2xl" />
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-display text-lg mb-3 flex items-center gap-2"><CreditCard className="w-5 h-5" /> Payment</h4>
          <div className="space-y-3">
            <Input required placeholder="Card number" className="h-12 rounded-2xl" />
            <div className="grid grid-cols-2 gap-2">
              <Input required placeholder="MM / YY" className="h-12 rounded-2xl" />
              <Input required placeholder="CVC" className="h-12 rounded-2xl" />
            </div>
          </div>
        </div>

        <div className="bg-muted rounded-2xl p-4 space-y-1.5 text-sm">
          <div className="flex justify-between"><span className="text-muted-foreground">{items.length} items</span><span>${total.toFixed(2)}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{ship === 0 ? "FREE" : `$${ship.toFixed(2)}`}</span></div>
          <div className="flex justify-between font-display text-lg pt-2 border-t border-border"><span>Total</span><span>${(total + ship).toFixed(2)}</span></div>
        </div>
      </div>

      <div className="p-6 border-t border-border bg-card">
        <Button type="submit" className="w-full h-13 bg-gradient-fire rounded-2xl font-bold text-base shadow-pop">
          <Lock className="w-4 h-4 mr-2" /> Pay ${(total + ship).toFixed(2)}
        </Button>
        <p className="text-xs text-center text-muted-foreground mt-2">Demo checkout — no real payment processed.</p>
      </div>
    </form>
  );
};
