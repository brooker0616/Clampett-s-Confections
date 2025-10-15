
import React, { useMemo } from "react";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Textarea } from "./components/ui/textarea";
import { Badge } from "./components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "./components/ui/sheet";
import { Menu, Facebook, Instagram, Mail, Phone, MapPin, Clock, ShoppingBag, ChevronRight, Star, Leaf } from "lucide-react";
import { motion } from "framer-motion";

const brand = {
  primary: "#5b3a2e",
  accent: "#e8b86d",
  soft: "#fff7ec",
  dark: "#2a1a14",
};

function mailtoHref({ name, email, message }) {
  const subject = encodeURIComponent(`New Inquiry from ${name || "Website Visitor"}`);
  const body = encodeURIComponent(`Name: ${name || ""}\nEmail: ${email || ""}\n\n${message || ""}`);
  return `mailto:clampettsconfections@example.com?subject=${subject}&body=${body}`;
}

const menu = [
  {
    group: "Mini Cakes (4\" / 2‑layer)",
    note: "Perfect for gifts & pop‑ups",
    items: [
      { name: "Classic Vanilla Butter", price: 10 },
      { name: "Triple Chocolate", price: 12 },
      { name: "Pumpkin Spice (Seasonal)", price: 12, tag: "Seasonal" },
      { name: "Apple Cinnamon Crumble (Seasonal)", price: 12, tag: "Seasonal" },
    ],
  },
  {
    group: "Whoopie Pies",
    note: "Soft cakes, shelf‑stable fillings",
    items: [
      { name: "Classic Chocolate", price: 3 },
      { name: "Pumpkin Spice", price: 3.5, tag: "Seasonal" },
      { name: "Cinnamon", price: 3 },
    ],
  },
  {
    group: "Scones",
    note: "Tender, not dry—our specialty",
    items: [
      { name: "Blueberry Lemon", price: 3 },
      { name: "Chocolate Chip", price: 3 },
      { name: "Pumpkin Maple (Seasonal)", price: 3.25, tag: "Seasonal" },
    ],
  },
  {
    group: "Breads",
    note: "Available fresh or preorder",
    items: [
      { name: "Sandwich Bread Loaf", price: 6 },
      { name: "Hawaiian Sweet Rolls (12)", price: 10 },
    ],
  },
  {
    group: "Cookies",
    note: "Big, bakery‑style",
    items: [
      { name: "Chocolate Chip", price: 2.5 },
      { name: "Snickerdoodle", price: 2.5 },
      { name: "Homemade “Oreo” Sandwich", price: 3 },
    ],
  },
];

function TruckLogo({ className = "w-10 h-10" }) {
  return (
    <svg viewBox="0 0 200 80" className={className} aria-label="Clampett’s truck logo" role="img">
      <g fill={brand.primary}>
        <rect x="10" y="30" width="90" height="30" rx="4" />
        <rect x="95" y="20" width="60" height="40" rx="4" />
        <rect x="150" y="32" width="35" height="28" rx="3" />
        <circle cx="50" cy="65" r="10" fill={brand.dark} />
        <circle cx="140" cy="65" r="10" fill={brand.dark} />
        <rect x="120" y="25" width="25" height="10" fill={brand.accent} />
      </g>
    </svg>
  );
}

const NavLink = ({ href, children }) => (
  <a href={href} className="text-sm md:text-base hover:opacity-80 transition-opacity">
    {children}
  </a>
);

function Section({ id, title, eyebrow, children }) {
  return (
    <section id={id} className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4">
        {eyebrow && (
          <div className="text-xs uppercase tracking-widest" style={{ color: brand.primary }}>
            {eyebrow}
          </div>
        )}
        <h2 className="text-3xl md:text-4xl font-bold mt-2" style={{ color: brand.dark }}>
          {title}
        </h2>
        <div className="mt-6 md:mt-8">{children}</div>
      </div>
    </section>
  );
}

export default function ClampettsConfections() {
  const year = new Date().getFullYear();

  const featureCards = useMemo(
    () => [
      {
        icon: <Leaf className="w-5 h-5" />,
        title: "Home‑Baked Quality",
        text: "Small‑batch bakes with premium ingredients for flavor that feels like home.",
      },
      {
        icon: <Star className="w-5 h-5" />,
        title: "Crowd Favorites",
        text: "Our best‑sellers include whoopie pies, moist scones, and mini cakes.",
      },
      {
        icon: <ShoppingBag className="w-5 h-5" />,
        title: "Preorder & Pop‑Ups",
        text: "Order ahead or catch us at local stands and events in Howard County, IN.",
      },
    ],
    []
  );

  return (
    <div className="min-h-screen bg-white" style={{ scrollBehavior: "smooth" }}>
      <div className="w-full text-xs" style={{ background: brand.soft, color: brand.primary }}>
        <div className="max-w-6xl mx-auto px-4 py-2 flex items-center gap-4 justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>Preorder • Pop‑ups • Custom bakes</span>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <a href="tel:+17655551212" className="hover:underline flex items-center gap-1"><Phone className="w-4 h-4" /> (765) 555‑1212</a>
            <a href="mailto:clampettsconfections@example.com" className="hover:underline flex items-center gap-1"><Mail className="w-4 h-4" /> Email Us</a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/90">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <TruckLogo className="w-8 h-8" />
            <div>
              <div className="font-extrabold tracking-tight text-lg" style={{ color: brand.primary }}>Clampett’s Confections</div>
              <div className="text-xs text-neutral-500">Howard County, Indiana</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6" style={{ color: brand.dark }}>
            <NavLink href="#menu">Menu</NavLink>
            <NavLink href="#about">About</NavLink>
            <NavLink href="#order">Order</NavLink>
            <NavLink href="#contact">Contact</NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <a aria-label="Instagram" href="#" className="p-2 rounded-full hover:bg-neutral-100"><Instagram className="w-5 h-5" /></a>
            <a aria-label="Facebook" href="#" className="p-2 rounded-full hover:bg-neutral-100"><Facebook className="w-5 h-5" /></a>

            <Sheet>
              <SheetTrigger className="md:hidden p-2 rounded-lg hover:bg-neutral-100" aria-label="Open menu">
                <Menu className="w-5 h-5" />
              </SheetTrigger>
              <SheetContent side="right" className="w-64 p-6">
                <div className="mt-8 flex flex-col gap-4" style={{ color: brand.dark }}>
                  <NavLink href="#menu">Menu</NavLink>
                  <NavLink href="#about">About</NavLink>
                  <NavLink href="#order">Order</NavLink>
                  <NavLink href="#contact">Contact</NavLink>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden" style={{ background: brand.soft }}>
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight" style={{ color: brand.dark }}>
              Small‑batch bakes with <span style={{ color: brand.primary }}>big heart</span>.
            </h1>
            <p className="mt-4 text-lg text-neutral-700">
              From soft, pillowy whoopie pies to tender scones and adorable mini cakes, we bake treats that make moments.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button className="rounded-2xl px-5 py-3 text-base" style={{ background: brand.primary }}>
                <a href="#order">Preorder Now</a>
              </Button>
              <Button variant="secondary" className="rounded-2xl px-5 py-3 text-base border" style={{ borderColor: brand.primary, color: brand.primary }}>
                <a href="#menu">See Menu</a>
              </Button>
            </div>
            <div className="mt-6 flex items-center gap-3 text-sm text-neutral-600">
              <Star className="w-4 h-4" /> Loved at local pop‑ups & events
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="relative">
            <div className="aspect-[4/3] rounded-2xl shadow-xl bg-white flex items-center justify-center border" style={{ borderColor: brand.accent }}>
              <div className="text-center p-6">
                <TruckLogo className="w-24 h-24 mx-auto" />
                <div className="font-bold mt-3" style={{ color: brand.primary }}>Clampett’s Confections</div>
                <p className="text-neutral-500 text-sm">Brand photo / collage goes here</p>
              </div>
            </div>
            <Badge className="absolute -bottom-3 left-6 shadow" style={{ background: brand.accent, color: brand.dark }}>
              Family‑run • Est. {year}
            </Badge>
          </motion.div>
        </div>
      </section>

      <Section id="features" title="What makes us different" eyebrow="Our promise">
        <div className="grid md:grid-cols-3 gap-6">
          {featureCards.map((f, i) => (
            <Card key={i} className="rounded-2xl">
              <CardHeader>
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: brand.soft, color: brand.primary }}>
                  {f.icon}
                </div>
                <CardTitle className="mt-3" style={{ color: brand.dark }}>{f.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-neutral-600">{f.text}</CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="menu" title="Menu" eyebrow="Fresh bakes & favorites">
        <div className="grid md:grid-cols-2 gap-6">
          {menu.map((group, idx) => (
            <Card key={idx} className="rounded-2xl border-neutral-200">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center justify-between">
                  <span>{group.group}</span>
                  {group.note && (
                    <span className="text-xs font-normal text-neutral-500">{group.note}</span>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {group.items.map((it, i2) => (
                    <li key={i2} className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-2">
                        {it.tag && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] border" style={{ borderColor: brand.accent, color: brand.primary }}>{it.tag}</span>
                        )}
                        <span className="text-neutral-800">{it.name}</span>
                      </div>
                      <span className="font-semibold" style={{ color: brand.primary }}>${it.price.toFixed(2)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4">
                  <Button className="rounded-xl" style={{ background: brand.primary }}>
                    <a href="#order" className="flex items-center">Order this <ChevronRight className="w-4 h-4 ml-1" /></a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="text-xs text-neutral-500 mt-4">Prices may vary for custom designs and event quantities. Ask about bulk pricing.</p>
      </Section>

      <Section id="about" title="Our Story" eyebrow="Family bakery">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="prose max-w-none">
            <p>
              Hi! We’re Clampett’s Confections—home bakers in Howard County, Indiana. We love crafting nostalgic treats with a modern twist, 
              using time‑tested recipes that prioritize tenderness, flavor, and a beautiful finish.
            </p>
            <p>
              We pop up at local markets and take preorders for pickups. Have a birthday, team event, or a just‑because craving? We’ve got you.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge style={{ background: brand.soft, color: brand.primary }}>Whoopie Pies</Badge>
              <Badge style={{ background: brand.soft, color: brand.primary }}>Mini Cakes</Badge>
              <Badge style={{ background: brand.soft, color: brand.primary }}>Scones</Badge>
              <Badge style={{ background: brand.soft, color: brand.primary }}>Breads</Badge>
            </div>
          </div>
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Indiana Cottage Food Compliance</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-neutral-700">
              <ul className="list-disc pl-5 space-y-2">
                <li>Sold direct to consumer at home, markets, pop‑ups, or events.</li>
                <li>Not for resale; no interstate shipping.</li>
                <li>Label includes business name, address, product name, ingredients by weight, allergens, and the statement: <em>“This product is home produced and processed and the production area has not been inspected by the State Department of Health.”</em></li>
              </ul>
              <p className="text-xs text-neutral-500 mt-3">This is a summary for convenience, not legal advice. Always verify the latest Indiana requirements.</p>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section id="order" title="Preorder & Custom Requests" eyebrow="How to buy">
        <div className="grid md:grid-cols-5 gap-8">
          <div className="md:col-span-3">
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle>Quick Inquiry</CardTitle>
              </CardHeader>
              <CardContent>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const fd = new FormData(e.currentTarget);
                    const href = mailtoHref({
                      name: fd.get("name"),
                      email: fd.get("email"),
                      message: fd.get("message"),
                    });
                    window.location.href = href;
                  }}
                  className="space-y-4"
                >
                  <div className="grid md:grid-cols-2 gap-3">
                    <Input name="name" placeholder="Your name" required className="rounded-xl" />
                    <Input name="email" type="email" placeholder="Email" required className="rounded-xl" />
                  </div>
                  <Textarea name="message" placeholder="Tell us what you’d like (item, date, quantity)" rows={5} className="rounded-xl" />
                  <Button type="submit" className="rounded-xl" style={{ background: brand.primary }}>Send Email</Button>
                </form>
                <p className="text-xs text-neutral-500 mt-3">Prefer a form? Link your Google Form or Jotform here.</p>
              </CardContent>
            </Card>
          </div>

          <div className="md:col-span-2">
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle>Pickup & Pop‑Up Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-neutral-700">
                <div className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5" /> Howard County, Indiana</div>
                <div className="flex items-start gap-2"><Clock className="w-4 h-4 mt-0.5" /> Lead time: 48–72 hours for most orders</div>
                <div className="flex items-start gap-2"><ShoppingBag className="w-4 h-4 mt-0.5" /> Payment: Cash, Card, or Venmo (@clampetts) at pickup</div>
                <Button variant="secondary" className="w-full rounded-xl border" style={{ borderColor: brand.primary, color: brand.primary }}>
                  <a href="#" target="_blank" rel="noreferrer">Open Preorder Form</a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </Section>

      <Section id="contact" title="Contact" eyebrow="Say hello">
        <div className="grid md:grid-cols-3 gap-6 text-sm">
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>General</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <a href="mailto:clampettsconfections@example.com" className="flex items-center gap-2 hover:underline">
                <Mail className="w-4 h-4" /> clampettsconfections@example.com
              </a>
              <a href="tel:+17655551212" className="flex items-center gap-2 hover:underline">
                <Phone className="w-4 h-4" /> (765) 555‑1212
              </a>
            </CardContent>
          </Card>
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Social</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <a href="#" className="flex items-center gap-2 hover:underline"><Facebook className="w-4 h-4" /> Facebook</a>
              <a href="#" className="flex items-center gap-2 hover:underline"><Instagram className="w-4 h-4" /> Instagram</a>
            </CardContent>
          </Card>
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Pop‑Up Schedule</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-neutral-600">Add your upcoming dates and locations here.</p>
            </CardContent>
          </Card>
        </div>
      </Section>

      <footer className="mt-8 border-t">
        <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-6 text-sm">
          <div>
            <div className="flex items-center gap-2">
              <TruckLogo className="w-6 h-6" />
              <span className="font-semibold" style={{ color: brand.primary }}>Clampett’s Confections</span>
            </div>
            <p className="text-neutral-600 mt-2">Handcrafted baked goods made in a home kitchen under Indiana’s cottage food rules.</p>
          </div>
          <div>
            <div className="font-semibold mb-2" style={{ color: brand.dark }}>Quick Links</div>
            <ul className="space-y-1 text-neutral-700">
              <li><a className="hover:underline" href="#menu">Menu</a></li>
              <li><a className="hover:underline" href="#order">Preorder</a></li>
              <li><a className="hover:underline" href="#contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-2" style={{ color: brand.dark }}>Legal</div>
            <p className="text-xs text-neutral-500">
              This product is home produced and processed and the production area has not been inspected by the State Department of Health.
            </p>
          </div>
        </div>
        <div className="text-center text-xs text-neutral-500 pb-8">© {year} Clampett’s Confections. All rights reserved.</div>
      </footer>
    </div>
  );
}
