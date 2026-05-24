import { Mail, Phone, MapPin, Instagram, Twitter, Facebook, Youtube, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export const Contact = () => {
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message received! We'll get back to you within 24 hours.");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="container-x mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <span className="pill bg-foreground text-background mb-5">Say hi</span>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.95] mb-6">Let's <span className="text-fire">talk</span> snacks.</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-md">Wholesale, partnerships, or just want to tell us your favorite flavor? Drop us a line.</p>

            <ul className="space-y-4 mb-8">
              <ContactItem icon={Mail} label="Email" value="hello@crunchbite.co" />
              <ContactItem icon={Phone} label="Phone" value="+1 (555) 123-4567" />
              <ContactItem icon={MapPin} label="HQ" value="Brooklyn, NY · USA" />
            </ul>

            <div className="flex gap-3">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" aria-label="Social" className="w-12 h-12 rounded-full bg-foreground text-background grid place-items-center hover:bg-primary hover:scale-110 hover:-rotate-6 transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={onSubmit} className="glass rounded-3xl p-7 sm:p-9 shadow-card space-y-4">
            <h3 className="font-display text-3xl mb-2">Send a message</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input required placeholder="First name" className="h-12 rounded-2xl bg-background" />
              <Input required placeholder="Last name" className="h-12 rounded-2xl bg-background" />
            </div>
            <Input required type="email" placeholder="Email address" className="h-12 rounded-2xl bg-background" />
            <Input placeholder="Subject" className="h-12 rounded-2xl bg-background" />
            <Textarea required placeholder="Tell us what's on your mind…" rows={5} className="rounded-2xl bg-background resize-none" />
            <Button type="submit" size="lg" className="w-full bg-gradient-fire shadow-pop rounded-2xl font-bold h-14 hover:scale-[1.02] transition-transform">
              Send message <Send className="ml-1 w-4 h-4" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

const ContactItem = ({ icon: Icon, label, value }: any) => (
  <li className="flex items-center gap-4">
    <div className="w-12 h-12 rounded-2xl bg-gradient-sun grid place-items-center shrink-0 shadow-card">
      <Icon className="w-5 h-5 text-foreground" />
    </div>
    <div>
      <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{label}</div>
      <div className="font-bold">{value}</div>
    </div>
  </li>
);
