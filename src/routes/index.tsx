import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { Reveal } from "@/components/farm/Revel";
import {
  BarnIcon,
  CarIcon,
  ClockIcon,
  CupIcon,
  LeafIcon,
  PhoneIcon,
  PinIcon,
  PlateIcon,
  StarIcon,
  UsersIcon,
  WheatIcon,
} from "@/components/farm/icon";
import heroImg from "@/assets/Header.jpg";
import cafeImg from "@/assets/Cafe.jpg";
import cafe3Img from "@/assets/cafe 3.png";
import logoImg from "@/assets/logo.jpg";
import pastaImg from "@/assets/Pasta.png";
import sandwichImg from "@/assets/Sandwich.jpg";
import breadButterImg from "@/assets/Bread Butter.png";
import friesImg from "@/assets/Fries.png";
import whitePastaImg from "@/assets/White Pasta.jpg";
import snacksWallImg from "@/assets/snacks-wall.jpg";
import interior2Img from "@/assets/interior-2.jpg";

const DESCRIPTION =
  "Farm-fresh flavors rooted in calm — The Farm Cafe & Resto in Jalgaon. Coffee, small plates and farm specials, open 8 am to 10 pm daily.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Farm Cafe & Resto — Farm-Fresh Cafe in Jalgaon" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "The Farm Cafe & Resto — Jalgaon" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "restaurant" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  { label: "Home", href: "#top" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit Us", href: "#visit" },
];

const MENU = [
  {
    icon: PlateIcon,
    title: "Sandwiches / Toasts",
    tag: "Crispy & loaded",
    items: [
      ["Normal Cheese", "₹35 / ₹50"],
      ["Chilli Garlic Toast", "₹59 / ₹89"],
      ["Garlic Bread", "₹69 / ₹99"],
      ["Bread Butter", "—"],
      ["Veg Grilled Sandwich", "₹69 / ₹99"],
      ["Club Sandwich", "₹109 / ₹139"],
      ["Bombay Masala", "₹49 / ₹99"],
      ["Paneer Tikka Sandwich", "₹79 / ₹129"],
      ["Chatpata Toasts", "₹69 / ₹99"],
      ["Loaded Fries", "₹99 / ₹129"],
      ["Peri Peri Fries", "₹79 / ₹89"],
      ["French Fries", "₹69 / ₹99"],
      ["Nachos", "₹69 / ₹99"],
    ],
  },
  {
    icon: WheatIcon,
    title: "Maggie",
    tag: "Comfort in a bowl",
    items: [
      ["Veg Masala Maggie", "₹45 / ₹75"],
      ["Peri Peri Maggie", "₹65 / ₹95"],
      ["Plain Maggie", "₹69 / ₹99"],
      ["Maggie Normal Cheese", "—"],
    ],
  },
  {
    icon: PlateIcon,
    title: "Pasta",
    tag: "Creamy & saucy",
    items: [
      ["Red Sauce Pasta", "₹75 / ₹105"],
      ["White Sauce Pasta", "₹119 / ₹149"],
      ["Creamy Pasta", "₹99 / ₹129"],
    ],
  },
  {
    icon: CupIcon,
    title: "Cafe Classics / Drinks",
    tag: "Sips & refreshers",
    items: [
      ["Tea", "₹19"],
      ["Coffee", "₹30"],
      ["Black Coffee", "₹25"],
      ["Buttermilk", "₹25"],
      ["Lemon Tea", "₹25"],
      ["Herbal Tea", "₹20"],
      ["Fresh Lime Soda", "₹30"],
      ["Cold Coffee", "₹50"],
      ["OjasVita", "₹30"],
    ],
  },
  {
    icon: BarnIcon,
    title: "Indian / Breakfast",
    tag: "Local favourites",
    items: [
      ["Sabudana Khichdi", "₹60"],
      ["Butter Pav Bhaji", "₹99"],
      ["Pav Bhaji", "₹125"],
      ["Upma", "₹35"],
      ["Misal Pav", "₹70"],
      ["Rassa Pohe", "₹60"],
    ],
  },
  {
    icon: LeafIcon,
    title: "Fit & Fresh",
    tag: "Light & healthy",
    items: [
      ["Protein Banana Shake", "₹79"],
      ["Oats Bowl", "₹60"],
      ["Peanut Butter Multigrain Toast", "₹45"],
      ["Multigrain Toast", "₹70"],
      ["Sprout Bowl", "—"],
    ],
  },
  {
    icon: PlateIcon,
    title: "Add-ons",
    tag: "Extra goodness",
    items: [
      ["Cheese Dip", "₹30"],
      ["Mayo Dip", "₹30"],
      ["Extra Cheese", "₹30"],
      ["Packaging", "₹10 per item"],
    ],
  },
];

const ZOMATO_ORDER_URL = "https://www.zomato.com/jalgaon/the-farm-cafe-resto-2-jalgaon-locality/order";
const PHONE_NUMBER = "+919130656039";

const GALLERY = [
  { src: heroImg, alt: "The Farm Cafe exterior at night with thatched roof and string lights", cat: "Vibe", tall: false },
  { src: friesImg, alt: "Peri peri French fries in a wooden bowl", cat: "Food & Drink", tall: true },
  { src: cafeImg, alt: "Mud-walled Farm Cafe interior with tree trunks and lanterns", cat: "Photos by Owner", tall: true },
  { src: cafe3Img, alt: "Seating under the bamboo and thatch canopy with lanterns", cat: "Vibe", tall: true },
  { src: pastaImg, alt: "Red sauce penne pasta topped with cheese and parsley", cat: "Food & Drink", tall: true },
  { src: whitePastaImg, alt: "Creamy white sauce pasta with vegetables", cat: "Food & Drink", tall: false },
  { src: sandwichImg, alt: "Bombay masala grilled sandwich", cat: "Food & Drink", tall: false },
  { src: breadButterImg, alt: "Bread butter with a cup of chai on a rustic table", cat: "Food & Drink", tall: true },
  { src: interior2Img, alt: "Farm Cafe interior with thatched roof and wooden pillars at night", cat: "Photos by Owner", tall: true },
  { src: snacksWallImg, alt: "Wall of packaged snacks beside the Coffee and Chill signboard", cat: "Photos by Owner", tall: false },
];

const FILTERS = ["All", "Vibe", "Food & Drink", "Photos by Owner"];

const REVIEWS = [
  {
    name: "Lokesh Salunkhe",
    meta: "7 reviews · 3 months ago",
    text: "Best cafe in town 😎 Visit again n again 🫠 Best thing is theme 🌲🪴☘️🍂🍁",
    ratings: { food: 5, service: 5, atmosphere: 5 },
  },
  {
    name: "Mihir Patil",
    meta: "4 reviews · 4 months ago",
    text: "As the name suggests, the place provides a vibe sticking to our roots, great ambience, good food/drinks. Overall a very happening experience, worth it!",
  },
  {
    name: "Manish Patil",
    meta: "3 reviews · 2 months ago",
    text: "🌿☕ Hidden gem! Fresh food, peaceful vibes, and beautiful farm views all around. Perfect escape from the city hustle. 💚✨",
    ratings: { food: 5, service: 5, atmosphere: 5 },
  },
  {
    name: "Dnyanesh Patil",
    meta: "1 review · 4 weeks ago",
    text: "Amazing café with a cozy atmosphere and delicious food.",
    ratings: { food: 5, service: 5, atmosphere: 5 },
  },
  {
    name: "Sagar Sonawane",
    meta: "4 reviews · 3 months ago",
    text: "Really good atmosphere visit once for good vibe",
  },
  {
    name: "Himanshu",
    meta: "5 reviews · 3 months ago",
    text: "Amazing food & atmosphere!!",
    ratings: { food: 5, service: 5, atmosphere: 5 },
  },
  {
    name: "Dhanashree Chaudhari",
    meta: "4 reviews · 2 weeks ago",
    text: "The Chatpata Pasta is a must-try! It has the perfect balance of spicy and tangy flavors. Freshly made, delicious, and worth every bite. I'll definitely be coming back.",
  },
  {
    name: "Atharv Mundale",
    meta: "1 review · 3 weeks ago",
    text: "Fabulous atmosphere, aesthetics are 10/10",
  },
  {
    name: "Rupali Wani",
    meta: "a week ago",
    text: "Wonderful experience! Great food and service in a beautiful setting.",
    ratings: { food: 5, service: 5, atmosphere: 5 },
  },
  {
    name: "Abhishek Koli",
    meta: "1 review · 3 weeks ago",
    text: "Fantastic place with amazing food and service!",
    ratings: { food: 5, service: 5, atmosphere: 5 },
  },
];

const SERVICES = [
  "Dine-in",
  "Drive-through",
  "Takeaway",
  "Delivery",
  "No-contact delivery",
  "Kerbside pickup",
];

const INFO = [
  { icon: UsersIcon, label: "Great for groups" },
  { icon: LeafIcon, label: "Good for kids" },
  { icon: CupIcon, label: "Solo dining friendly" },
  { icon: PhoneIcon, label: "NFC & contactless payments" },
  { icon: BarnIcon, label: "Casual & trendy" },
];

const ADDRESS =
  "Infront of Softaid Computers, 8, near Golds Gym, Chatrapati Colony, Ramdas Colony, Jalgaon, Maharashtra 425002";

function Stars({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 text-gold ${className}`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <StarIcon key={i} />
      ))}
    </span>
  );
}

function Index() {
  const [scrolled, setScrolled] = useState(false);
  const [filter, setFilter] = useState("All");
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-scroll reviews every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentReviewIndex((prev) => (prev + 1) % REVIEWS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const shown = GALLERY.filter((g) => filter === "All" || g.cat === filter);

  return (
    <div id="top" className="min-h-screen">
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled ? "bg-background/95 border-b border-border backdrop-blur" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-4">
          <a href="#top" className="flex items-center gap-2">
            <img
              src={logoImg}
              alt="The Farm Cafe & Resto logo"
              className={`h-9 w-9 rounded-full border object-cover ${
                scrolled ? "border-border" : "border-card/50"
              }`}
            />
            <span
              className={`font-[family-name:var(--font-display)] text-lg leading-none font-semibold ${
                scrolled ? "text-foreground" : "text-card"
              }`}
            >
              The Farm
            </span>
          </a>

          <nav className="ml-auto hidden items-center gap-7 md:flex">
            {NAV.map((n) => (
              <a
                key={n.label}
                href={n.href}
                className={`text-sm tracking-wide transition-colors hover:text-gold ${
                  scrolled ? "text-muted-foreground" : "text-card/90"
                }`}
              >
                {n.label}
              </a>
            ))}
          </nav>

          <a
            href={ZOMATO_ORDER_URL}
            target="_blank"
            rel="noreferrer"
            className="ml-auto rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-gold-foreground transition-colors hover:bg-terracotta hover:text-terracotta-foreground md:ml-0"
          >
            Order Online
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <img
          src={heroImg}
          alt="The Farm Cafe & Resto at night — thatched roof, bamboo posts and warm string lights"
          className="h-[90vh] min-h-[560px] w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ backgroundImage: "var(--gradient-hero)" }}
          aria-hidden
        />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-6xl px-5 pt-16">
            <Reveal>
              <p className="script text-2xl text-gold">Farm fresh, since day one</p>
              <h1 className="mt-2 max-w-3xl text-5xl leading-[1.05] font-semibold text-card sm:text-6xl md:text-7xl">
                The Farm Cafe &amp; Resto
              </h1>
              <p className="mt-3 font-[family-name:var(--font-display)] text-2xl text-card/85">
                थे फार्म कैफे &amp; रेस्टो
              </p>
              <p className="mt-4 max-w-md text-lg text-card/80">
                Farm-fresh flavors, rooted in calm.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={ZOMATO_ORDER_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-gold px-7 py-3 font-medium text-gold-foreground transition-colors hover:bg-terracotta hover:text-terracotta-foreground"
                >
                  Order Online
                </a>
                <a
                  href="#menu"
                  className="rounded-full border border-card/60 px-7 py-3 font-medium text-card transition-colors hover:bg-gold hover:text-gold-foreground hover:border-gold"
                >
                  View Menu
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-card/80">
                <span className="inline-flex items-center gap-2">
                  <Stars /> 5.0 (10 reviews)
                </span>
                <span className="text-card/40">·</span>
                <span>Most items ₹19–₹149</span>
                <span className="text-card/40">·</span>
                <span>Open 8 am – 10 pm</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <Reveal>
            <p className="script text-2xl text-sage">Our story</p>
            <h2 className="mt-2 text-4xl leading-tight font-semibold sm:text-5xl">
              Back to your roots, right in the city
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              As the name suggests, we bring you back to your roots — fresh food, peaceful vibes,
              and the calm of a working farm in the middle of Jalgaon. Wooden tables, potted
              greens, string lights and slow mornings.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Our kitchen leans into the balance our guests love most: spicy and tangy, warm and
              comforting. Come for the coffee, stay for the farm views.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Farm views", "Peaceful", "Hidden gem", "Casual & trendy"].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative h-[420px] sm:h-[480px]">
              <img
                src={cafeImg}
                alt="Mud-walled cafe interior with tree trunks and lanterns"
                loading="lazy"
                className="paper absolute top-0 left-0 h-[62%] w-[58%] rotate-[-3deg] rounded-xl border-8 border-card object-cover"
              />
              <img
                src={cafe3Img}
                alt="Seating under the bamboo and thatch canopy"
                loading="lazy"
                className="paper absolute top-[18%] right-0 h-[52%] w-[46%] rotate-[4deg] rounded-xl border-8 border-card object-cover"
              />
              <img
                src={pastaImg}
                alt="Red sauce pasta served at The Farm Cafe"
                width={900}
                height={1100}
                loading="lazy"
                className="paper absolute bottom-0 left-[16%] h-[44%] w-[58%] rotate-[2deg] rounded-xl border-8 border-card object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="bg-sand py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal className="max-w-2xl">
            <p className="script text-2xl text-terracotta">From the kitchen</p>
            <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">Menu</h2>
            <p className="mt-4 text-muted-foreground">
              Farm-fresh bites, sandwiches, maggie, pasta and cafe classics. Most items ₹19–₹149.
              Cold drinks, bakery and ice cream are charged at MRP.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MENU.map((cat, i) => (
              <Reveal key={cat.title} delay={i * 70}>
                <div className="paper flex h-full flex-col rounded-2xl bg-card p-6">
                  <span className="text-sage">
                    <cat.icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-4 text-xl font-semibold">{cat.title}</h3>
                  <span className="script mt-1 text-lg text-terracotta">{cat.tag}</span>
                  <ul className="mt-5 space-y-3 border-t border-border pt-5 text-sm">
                    {cat.items.map(([name, price]) => (
                      <li key={name} className="flex items-baseline justify-between gap-3">
                        <span className="text-muted-foreground">{name}</span>
                        <span className="shrink-0 font-medium">{price}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 text-center">
            <a
              href={ZOMATO_ORDER_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded-full border border-foreground/25 px-7 py-3 font-medium transition-colors hover:border-gold hover:bg-gold hover:text-gold-foreground"
            >
              Order on Zomato
            </a>
            <p className="mt-4 text-sm text-muted-foreground">
              Or call{" "}
              <a href={`tel:${PHONE_NUMBER}`} className="font-medium text-foreground underline underline-offset-4 hover:text-gold">
                +91 91306 56039
              </a>{" "}
              to order direct and get 10% off.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="mx-auto max-w-6xl px-5 py-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="script text-2xl text-sage">The ambience</p>
            <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">A sunlit corner of the farm</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                  filter === f
                    ? "border-gold bg-gold text-gold-foreground"
                    : "border-border text-muted-foreground hover:border-gold"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {shown.map((g, i) => (
            <Reveal key={g.alt} delay={i * 70} className="mb-5 break-inside-avoid">
              <figure className="paper overflow-hidden rounded-2xl bg-card p-2">
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className={`w-full rounded-xl object-cover ${g.tall ? "h-[420px]" : "h-[260px]"}`}
                />
                <figcaption className="px-2 py-2.5 text-xs tracking-wide text-muted-foreground uppercase">
                  {g.cat}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="bg-sand py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="script text-2xl text-terracotta">Kind words</p>
              <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">Loved by locals</h2>
            </div>
            <div className="paper rounded-2xl bg-card px-6 py-4 text-center">
              <div className="font-[family-name:var(--font-display)] text-3xl font-semibold">
                5.0
              </div>
              <Stars className="mt-1" />
              <div className="mt-1 text-xs text-muted-foreground">{REVIEWS.length} reviews</div>
            </div>
          </Reveal>

          {/* Auto-scrolling carousel */}
          <div className="mt-12 relative">
            <div className="overflow-hidden">
              <div className="transition-all duration-700 ease-in-out">
                {REVIEWS.map((r, i) => (
                  <div
                    key={r.name}
                    className={`transition-opacity duration-700 ${
                      i === currentReviewIndex ? "opacity-100" : "opacity-0 hidden"
                    }`}
                  >
                    <Reveal>
                      <blockquote className="paper flex h-full flex-col rounded-2xl bg-card p-7 mx-auto max-w-2xl">
                        <Stars />
                        <p className="mt-4 leading-relaxed text-muted-foreground text-lg">"{r.text}"</p>
                        <footer className="mt-6 border-t border-border pt-4">
                          <div className="font-medium">{r.name}</div>
                          <div className="text-xs text-muted-foreground">{r.meta}</div>
                        </footer>
                      </blockquote>
                    </Reveal>
                  </div>
                ))}
              </div>
            </div>

            {/* Carousel indicators */}
            <div className="mt-8 flex justify-center gap-2">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentReviewIndex(i)}
                  className={`rounded-full transition-all ${
                    i === currentReviewIndex
                      ? "h-3 w-8 bg-terracotta"
                      : "h-2 w-2 bg-border hover:bg-muted-foreground"
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Visit */}
      <section id="visit" className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid gap-12 md:grid-cols-2">
          <Reveal>
            <p className="script text-2xl text-sage">Come over</p>
            <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">Visit us</h2>

            <div className="paper mt-8 overflow-hidden rounded-2xl border border-border bg-card">
              <iframe
                title="Map to The Farm Cafe & Resto, Jalgaon"
                src="https://www.google.com/maps?q=XHW4%2BWH%20Jalgaon%2C%20Maharashtra&output=embed"
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="space-y-4 p-6 text-sm">
                <p className="flex gap-3 text-muted-foreground">
                  <span className="text-sage">
                    <PinIcon className="h-5 w-5 shrink-0" />
                  </span>
                  {ADDRESS}
                </p>
                <p className="flex gap-3 text-muted-foreground">
                  <span className="text-sage">
                    <ClockIcon className="h-5 w-5 shrink-0" />
                  </span>
                  Opens 8 am · Closes 10 pm, daily
                </p>
                <p className="flex gap-3 text-muted-foreground">
                  <span className="text-sage">
                    <CarIcon className="h-5 w-5 shrink-0" />
                  </span>
                  Free parking lot &amp; street parking
                </p>
                <p className="flex gap-3 text-muted-foreground">
                  <span className="text-sage">
                    <PhoneIcon className="h-5 w-5 shrink-0" />
                  </span>
                  <a href={`tel:${PHONE_NUMBER}`} className="hover:text-gold">
                    +91 91306 56039
                  </a>
                </p>
                <a
                  href="https://maps.google.com/?q=The+Farm+Cafe+%26+Resto+Jalgaon"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-2.5 font-medium text-gold-foreground transition-colors hover:bg-terracotta hover:text-terracotta-foreground"
                >
                  Get directions
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <h3 className="text-xl font-semibold">Order from us</h3>
            <div className="paper mt-5 rounded-2xl bg-card p-6">
              <a
                href={ZOMATO_ORDER_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 font-medium text-gold-foreground transition-colors hover:bg-terracotta hover:text-terracotta-foreground"
              >
                Order online on Zomato
              </a>
              <p className="mt-4 text-center text-sm text-muted-foreground">
                Or call{" "}
                <a href={`tel:${PHONE_NUMBER}`} className="font-medium text-foreground underline underline-offset-4 hover:text-gold">
                  +91 91306 56039
                </a>{" "}
                and get 10% off.
              </p>
            </div>

            <h3 className="mt-10 text-xl font-semibold">How you can order</h3>
            <div className="mt-5 flex flex-wrap gap-3">
              {SERVICES.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-border bg-card px-5 py-2.5 text-sm text-muted-foreground transition-colors hover:border-gold hover:text-foreground"
                >
                  {s}
                </span>
              ))}
            </div>

            <h3 className="mt-10 text-xl font-semibold">Good to know</h3>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {INFO.map((it) => (
                <li key={it.label} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sand text-sage">
                    <it.icon className="h-5 w-5" />
                  </span>
                  {it.label}
                </li>
              ))}
            </ul>

            <div className="paper mt-10 rounded-2xl bg-sand p-7">
              <p className="script text-2xl text-terracotta">Hidden gem</p>
              <p className="mt-2 text-muted-foreground">
                Fresh food, peaceful vibes and farm views all around — a perfect escape from the
                city hustle.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <img
                src={logoImg}
                alt="The Farm Cafe & Resto logo"
                className="h-10 w-10 rounded-full border border-primary-foreground/30 object-cover"
                loading="lazy"
              />
              <span className="font-[family-name:var(--font-display)] text-xl font-semibold">
                The Farm Cafe &amp; Resto
              </span>
            </div>
            <p className="mt-2 font-[family-name:var(--font-display)] text-primary-foreground/70">
              थे फार्म कैफे &amp; रेस्टो
            </p>
          </div>

          <div>
            <h4 className="text-sm tracking-widest uppercase opacity-60">Explore</h4>
            <ul className="mt-4 space-y-2 text-sm">
              {NAV.map((n) => (
                <li key={n.label}>
                  <a href={n.href} className="transition-colors hover:text-gold">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-sm">
            <h4 className="text-sm tracking-widest uppercase opacity-60">Find us</h4>
            <p className="mt-4 leading-relaxed text-primary-foreground/80">{ADDRESS}</p>
          </div>

          <div className="text-sm">
            <h4 className="text-sm tracking-widest uppercase opacity-60">Hours</h4>
            <p className="mt-4 text-primary-foreground/80">Every day · 8 am – 10 pm</p>
            <p className="mt-2 text-primary-foreground/80">Most items ₹19–₹149</p>
            <p className="mt-2 text-primary-foreground/80">
              <a href={`tel:${PHONE_NUMBER}`} className="hover:text-gold">+91 91306 56039</a>
            </p>
            <div className="mt-4 flex gap-3">
              {[CupIcon, LeafIcon, WheatIcon].map((Icon, i) => (
                <span
                  key={i}
                  className="grid h-9 w-9 place-items-center rounded-full border border-primary-foreground/25"
                >
                  <Icon className="h-4.5 w-4.5" />
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-primary-foreground/15 py-6 text-center text-xs text-primary-foreground/60">
          Made with 🌿 in Jalgaon
        </div>
      </footer>
    </div>
  );
}
