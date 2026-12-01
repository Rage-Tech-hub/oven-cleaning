import { useEffect, useState, type FormEvent } from "react";
import BeforeAfter from "./components/BeforeAfter";
import Reveal from "./components/Reveal";
import logoFull from "./assets/logo.png";

/* ------------------------------------------------------------------ */
/* PLACEHOLDER CONSTANTS — owner must replace before launch            */
/* ------------------------------------------------------------------ */
const PHONE_DISPLAY = "020 0000 0000"; // [REPLACE: real London number]
const PHONE_HREF = "tel:+442000000000"; // [REPLACE: matching tel: URI]
const EMAIL = "hello@theovencompany.co.uk"; // [REPLACE: real email]

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

function PTag({ children = "placeholder" }: { children?: string }) {
  return (
    <span className="mx-0.5 inline-flex translate-y-[-1px] items-center rounded-sm border border-dashed border-ember/70 bg-ember/10 px-1.5 py-px font-body text-[10px] font-bold uppercase tracking-[0.14em] text-flame">
      {children}
    </span>
  );
}

function BrandMark({ className = "" }: { className?: string }) {
  return (
    <img
      src={logoFull}
      alt="The Oven Company"
      className={`rounded-md bg-white object-contain ${className}`}
    />
  );
}

function IconPhone({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9z" />
    </svg>
  );
}

function IconArrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function IconCheck({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

function IconClock({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  );
}

function IconPound({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M14.8 8.6a2.6 2.6 0 0 0-4.6 1.6c0 2.2-1.7 3-1.7 3h6.2M8.5 13.2h4.4M9 16.6c1.2-.9 2.6-.9 3.6 0s2.3.9 3.4 0" />
    </svg>
  );
}

function IconLeaf({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 20c8 1 16-4 16-14-10 0-15 5-16 14z" />
      <path d="M4 20c3-6 7-9 12-11" />
    </svg>
  );
}

function IconShield({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2.5 4.5 5.5v6c0 4.6 3.2 8.4 7.5 10 4.3-1.6 7.5-5.4 7.5-10v-6L12 2.5z" />
      <path d="m8.8 12 2.2 2.2 4.2-4.4" />
    </svg>
  );
}

function IconSpark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2l2.1 7.9L22 12l-7.9 2.1L12 22l-2.1-7.9L2 12l7.9-2.1L12 2z" />
    </svg>
  );
}

function StarRow({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} aria-hidden="true">
      {[...Array(5)].map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-4 w-4 fill-ember">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L10 14.9l-5.3 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

function SectionEyebrow({ children, dark = false }: { children: string; dark?: boolean }) {
  return (
    <p className={`mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] ${dark ? "text-ember" : "text-flamedark"}`}>
      <IconSpark className="h-3.5 w-3.5" />
      {children}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const TICKER_ITEMS = [
  "Single ovens",
  "Double ovens",
  "Range cookers",
  "AGAs & Rayburns",
  "Hobs",
  "Extractors",
  "Microwaves",
  "BBQs",
  "Fridges & freezers",
];

const PAIN_ROWS = [
  {
    n: "01",
    complaint: "The van never shows.",
    detail:
      "Cancelled on the day. Vague four-hour windows. A “running late” text after you took the morning off work. These are the most repeated complaints in London oven-cleaning reviews.",
    answer:
      "A confirmed two-hour window when you book, a reminder the day before, and an “on our way” text with your technician's name. If we run late, you hear it from us first. [CONFIRM YOUR BOOKING PROCESS]",
  },
  {
    n: "02",
    complaint: "The price moves after you book.",
    detail:
      "A £55 quote that becomes £80 on the day. Surprise “flat charges” nobody mentioned. Heavy upsells on the phone before anyone has seen your oven.",
    answer:
      "One fixed price, agreed before we book — based on your appliance, not your postcode or your floor number. No extras on the day. No payment until you've inspected the clean.",
  },
  {
    n: "03",
    complaint: "Chemical smell for days.",
    detail:
      "Caustic residue left in the cavity. Food that tastes of cleaner. In the worst reviewed cases, spilled fluid that stained wooden floors.",
    answer:
      "Non-caustic, biodegradable products [CONFIRM YOUR RANGE]. Racks and trays cleaned in a sealed tank — not your sink. Floor covers down, surfaces wiped, every scrap of mess out the door with us.",
  },
];

const SERVICES = [
  {
    name: "Single oven",
    price: "£—",
    tag: null as string | null,
    includes: ["Cavity, roof, floor & sides", "Door & glass (split where possible)", "Racks & trays, tank-cleaned", "Seals, hinges & exterior", "Full wipe-down before we leave"],
  },
  {
    name: "Double oven",
    price: "£—",
    tag: "Most booked",
    includes: ["Both cavities, inside & out", "Doors & glass (split where possible)", "All racks & trays, tank-cleaned", "Seals, hinges, trims & exterior", "Control panel & full wipe-down"],
  },
  {
    name: "Range cooker / AGA",
    price: "£—",
    tag: null as string | null,
    includes: ["Priced per cavity — quote before we book", "Enamel-safe method [CONFIRM]", "Hob, lids and hotplate included", "All removable parts tank-cleaned", "Full wipe-down before we leave"],
  },
];

const ADDONS = [
  { name: "Hob", note: "gas, ceramic or induction" },
  { name: "Extractor", note: "filters degreased" },
  { name: "Microwave", note: "inside & out" },
  { name: "BBQ", note: "grates & body" },
  { name: "Fridge / freezer", note: "interior deep clean" },
];

const STEPS = [
  {
    n: "1",
    title: "Tell us what you've got",
    body: "60 seconds on the form below, or a two-minute call. We confirm your fixed price and book a two-hour arrival window that suits you.",
  },
  {
    n: "2",
    title: "We turn up inside the window",
    body: "Floor covers down, door and racks out where the maker allows, parts cleaned in a sealed tank. Your kitchen stays yours. [CONFIRM PROCESS]",
  },
  {
    n: "3",
    title: "You check it — then pay",
    body: "We walk through the clean together. You pay only when you're happy, by card or bank transfer. [CONFIRM PAYMENT METHODS]",
  },
];

const FIVE_STAR_QUOTES = [
  { text: "An absolutely amazing job — it was gleaming like a new oven. The little extras: he gave the fan a good clean, put a new bulb in and supplied a new liner.", src: "A1 Oven Clean customer, Trustpilot [VERIFIED]" },
  { text: "Arrived promptly, minimal mess, and used coverings for my floor. My oven looks brand new — literally gleaming.", src: "Ovenclean customer, Trustpilot [VERIFIED]" },
  { text: "They took the oven apart and cleaned it to such a point that it literally looks like new. I was asked to check I was happy before signing.", src: "OvenGleamers customer, Trustpilot [VERIFIED]" },
  { text: "Prompt, friendly — and there was no smell or mess. Never any comments about the dreadful state of the oven. He was polite and just got on with it.", src: "OvenKing customer, Trustpilot [VERIFIED]" },
  { text: "All the cleaning products were organic and eco-friendly, and nothing went down my drains.", src: "OvenGleamers customer, Trustpilot [VERIFIED]" },
  { text: "Clear with the quote, reasonably priced, turned up on time — and my oven is now sparkling.", src: "The Oven Maiden customer, Trustpilot [VERIFIED]" },
];

const WHY_ROWS = [
  {
    icon: IconClock,
    title: "Real arrival windows",
    body: "A confirmed two-hour slot, a day-before reminder and an “on our way” text. You should never have to chase us. [CONFIRM PROCESS]",
  },
  {
    icon: IconPound,
    title: "The price we quote is the price you pay",
    body: "Fixed before booking. No day-of extras, no deposits, and no payment until you've checked the clean yourself.",
  },
  {
    icon: IconLeaf,
    title: "Products safe around food, kids and pets",
    body: "Non-caustic, biodegradable cleaners with no harsh fumes — your oven is usable as soon as we leave. [CONFIRM PRODUCT RANGE]",
  },
  {
    icon: IconShield,
    title: "Insured and background-checked",
    body: "You're letting someone into your kitchen. Our team is trained, insured and DBS-checked. [PROVIDE INSURANCE & DBS DETAILS]",
  },
];

const GUARANTEE_POINTS = [
  "We arrive inside your confirmed window, or £[X] comes off the bill. [SET AMOUNT]",
  "Spot anything missed? Tell us within 48 hours and we return to re-clean it free.",
  "You inspect the clean before any payment is taken. Always.",
];

const FAQS = [
  {
    q: "Are the products safe around children, pets and food?",
    a: "Yes. We use non-caustic, biodegradable cleaners rather than the harsh caustic soda used by some operators. Everything is rinsed and wiped down, and the oven can be used straight away. [CONFIRM YOUR PRODUCT RANGE]",
  },
  {
    q: "How long does a clean take?",
    a: "Roughly 1.5–2 hours for a single oven and 2.5–3.5 hours for a double oven or range cooker, depending on condition. [INFERRED FROM TYPICAL LONDON OPERATORS — CONFIRM YOUR REAL TIMES]",
  },
  {
    q: "Do you take the oven door and glass apart?",
    a: "Where the manufacturer allows it, yes — the door is split so grease between the glass panels comes out, not just gets pushed around. Racks and trays are cleaned in a sealed tank in the van. [CONFIRM YOUR PROCESS]",
  },
  {
    q: "Will my kitchen smell of chemicals afterwards?",
    a: "No. Non-caustic products mean no lingering fumes, and we wipe every surface we touch before we leave. [CONFIRM]",
  },
  {
    q: "Do I pay a deposit when I book?",
    a: "No. We confirm your fixed price up front, but payment happens after you've inspected the clean. [DECIDE YOUR PAYMENT POLICY — deposit-chasing is one of the most complained-about practices in this market]",
  },
  {
    q: "What if I notice something after you've left?",
    a: "Tell us within 48 hours and we'll come back and re-clean it free. [DRAFT GUARANTEE — OWNER SIGN-OFF NEEDED]",
  },
  {
    q: "Which parts of London do you cover?",
    a: "[CONFIRM YOUR BOROUGH/POSTCODE LIST AND ANY TRAVEL CHARGES — the footer lists placeholder boroughs to replace.]",
  },
];

const AREAS_PLACEHOLDER = [
  "Westminster",
  "Camden",
  "Islington",
  "Hackney",
  "Southwark",
  "Lambeth",
  "Wandsworth",
  "Hammersmith",
  "Ealing",
  "Richmond",
  "Barnet",
  "Greenwich",
];

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-ink/95 backdrop-blur-sm transition-shadow duration-300 ${
        scrolled ? "border-coal shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-3 text-paper">
          <BrandMark className="h-14 w-auto p-[3px] sm:h-16" />
          <span className="hidden leading-none sm:block">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-ash">
              Oven &amp; appliance cleaning
            </span>
            <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.22em] text-ash">
              Greater London
            </span>
          </span>
        </a>
        <nav className="hidden items-center gap-6 text-sm font-semibold text-ash lg:flex" aria-label="Main">
          <a href="#services" className="transition-colors hover:text-paper">Services</a>
          <a href="#how-it-works" className="transition-colors hover:text-paper">How it works</a>
          <a href="#why-us" className="transition-colors hover:text-paper">Why us</a>
          <a href="#faq" className="transition-colors hover:text-paper">FAQ</a>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={PHONE_HREF}
            className="hidden items-center gap-2 text-sm font-bold text-paper transition-colors hover:text-ember sm:flex"
          >
            <IconPhone className="h-4 w-4 text-flame" />
            {PHONE_DISPLAY} <PTag>phone</PTag>
          </a>
          <a
            href="#quote"
            className="inline-flex items-center gap-2 rounded-md bg-flame px-4 py-2.5 text-sm font-extrabold text-ink transition-all duration-200 hover:bg-flamedeep hover:-translate-y-0.5"
          >
            Get a fixed quote
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink text-paper">
      {/* ambient heat glow + faint grid */}
      <div className="heat-glow pointer-events-none absolute -right-40 top-10 h-[560px] w-[560px] rounded-full" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(245,241,232,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(245,241,232,0.5) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24 lg:pt-20">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-coal bg-coal/60 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-ember">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
              </span>
              Oven &amp; appliance cleaning · Greater London
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
              <span className="mask-line is-visible"><span>Your oven, back to</span></span>
              <span className="mask-line is-visible" style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
                <span>
                  the <em className="not-italic text-ember">day it was installed.</em>
                </span>
              </span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ash sm:text-lg">
              The Oven Company deep-cleans ovens, hobs, extractors, AGAs and range cookers — at your kitchen table,
              across Greater London <PTag>confirm areas</PTag>. One fixed price agreed before we book. You pay only
              after you've checked the clean.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#quote"
                className="group inline-flex items-center justify-center gap-2.5 rounded-md bg-flame px-7 py-4 text-base font-extrabold text-ink shadow-[0_14px_35px_-10px_rgba(232,89,12,0.55)] transition-all duration-200 hover:bg-flamedeep hover:text-paper hover:-translate-y-0.5"
              >
                Get my fixed-price quote
                <IconArrow className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-2.5 rounded-md border border-ash/40 px-7 py-4 text-base font-bold text-paper transition-all duration-200 hover:border-ember hover:text-ember"
              >
                <IconPhone className="h-5 w-5" />
                Call {PHONE_DISPLAY}
              </a>
            </div>
          </Reveal>
          <Reveal delay={320}>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ash">
              <span className="inline-flex items-center gap-2 rounded-md border border-dashed border-ash/40 px-3 py-1.5">
                <StarRow />
                <span>
                  <strong className="text-paper">[RATING]</strong> on Google · <strong className="text-paper">[N]</strong> reviews{" "}
                  <PTag>add after first reviews</PTag>
                </span>
              </span>
              <span className="inline-flex items-center gap-2">
                <IconCheck className="h-4 w-4 text-flame" /> No deposit
              </span>
              <span className="inline-flex items-center gap-2">
                <IconCheck className="h-4 w-4 text-flame" /> Pay after you've checked
              </span>
            </div>
          </Reveal>
        </div>
        <Reveal delay={200} className="relative">
          <BeforeAfter />
        </Reveal>
      </div>
    </section>
  );
}

function Ticker() {
  const row = (
    <div className="flex items-center" aria-hidden="true">
      {TICKER_ITEMS.map((item) => (
        <span key={item} className="flex items-center">
          <span className="px-5 font-display text-sm font-bold uppercase tracking-[0.2em] text-ink sm:text-base">{item}</span>
          <IconSpark className="h-3 w-3 text-navydeep" />
        </span>
      ))}
    </div>
  );
  return (
    <div className="marquee overflow-hidden border-y border-flamedeep bg-flame py-3">
      <div className="marquee-track">
        {row}
        {row}
      </div>
      <p className="sr-only">We clean: {TICKER_ITEMS.join(", ")}.</p>
    </div>
  );
}

function PainSection() {
  return (
    <section className="bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionEyebrow>Sound familiar?</SectionEyebrow>
          <h2 className="max-w-2xl font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Why people dread booking an oven clean — and how we run it differently.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-soot sm:text-lg">
            We read hundreds of reviews of London oven-cleaning companies so you don't have to. The same three
            problems come up again and again.
          </p>
        </Reveal>
        <div className="mt-12 space-y-4">
          {PAIN_ROWS.map((row, i) => (
            <Reveal key={row.n} delay={i * 90}>
              <div className="group grid gap-5 rounded-lg border border-line bg-parchment/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-flame/50 hover:shadow-[0_20px_45px_-20px_rgba(34,27,18,0.35)] sm:p-8 lg:grid-cols-[64px_1fr_40px_1fr] lg:items-start">
                <span className="font-display text-3xl font-extrabold text-flame/70 sm:text-4xl">{row.n}</span>
                <div>
                  <h3 className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">“{row.complaint}”</h3>
                  <p className="mt-2 text-sm leading-relaxed text-soot sm:text-base">{row.detail}</p>
                </div>
                <span className="hidden justify-center pt-1 text-flame lg:flex" aria-hidden="true">
                  <IconArrow className="h-8 w-8" />
                </span>
                <div className="border-t border-line pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-navydeep">How we run it</p>
                  <p className="mt-2 text-sm font-medium leading-relaxed sm:text-base">{row.answer}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <p className="mt-6 max-w-3xl text-xs leading-relaxed text-soot">
            Complaint themes mined from public Trustpilot reviews of London oven-cleaning providers (including
            ovensupport.co.uk — trustpilot.com/review/ovensupport.co.uk) [VERIFIED]. We are not affiliated with, and do
            not name-check, any provider on this page beyond this research note.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="bg-parchment py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionEyebrow>Services &amp; pricing</SectionEyebrow>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="max-w-xl font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              One price. Agreed before we book.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-soot">
              Every clean below includes products, equipment and the wipe-down. Prices are fixed per appliance — never
              per postcode.
            </p>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {SERVICES.map((svc, i) => {
            const featured = svc.tag !== null;
            return (
              <Reveal key={svc.name} delay={i * 90} className="h-full">
                <article
                  className={`relative flex h-full flex-col rounded-lg border p-6 transition-all duration-300 hover:-translate-y-1.5 sm:p-7 ${
                    featured
                      ? "border-navydeep bg-navydeep text-paper shadow-[0_25px_60px_-25px_rgba(0,90,140,0.8)] hover:shadow-[0_35px_70px_-25px_rgba(0,90,140,0.9)]"
                      : "border-line bg-paper hover:border-flame/50 hover:shadow-[0_20px_45px_-20px_rgba(34,27,18,0.3)]"
                  }`}
                >
                  {featured && (
                    <span className="absolute -top-3 left-6 rounded-sm bg-flame px-2.5 py-1 font-display text-[11px] font-extrabold uppercase tracking-[0.16em] text-ink">
                      {svc.tag}
                    </span>
                  )}
                  <h3 className={`font-display text-2xl font-extrabold tracking-tight ${featured ? "text-ember" : ""}`}>{svc.name}</h3>
                  <p className="mt-3 flex items-baseline gap-2">
                    <span className={`font-display text-4xl font-extrabold ${featured ? "text-paper" : ""}`}>{svc.price}</span>
                    <span className={`text-xs font-bold uppercase tracking-[0.14em] ${featured ? "text-ash" : "text-soot"}`}>
                      from <PTag>set price</PTag>
                    </span>
                  </p>
                  <ul className={`mt-5 space-y-2.5 border-t pt-5 text-sm leading-relaxed ${featured ? "border-navy/40" : "border-line"}`}>
                    {svc.includes.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <IconCheck className={`mt-0.5 h-4 w-4 shrink-0 ${featured ? "text-ember" : "text-flame"}`} />
                        <span className={featured ? "text-paper/90" : "text-soot"}>{line}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#quote"
                    className={`mt-6 inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-extrabold transition-all duration-200 ${
                      featured
                        ? "bg-flame text-ink hover:bg-flamedeep hover:text-paper"
                        : "border border-ink/25 text-ink hover:border-flame hover:bg-flame hover:text-paper"
                    }`}
                  >
                    Price my {svc.name.toLowerCase()}
                    <IconArrow className="h-4 w-4" />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
        <Reveal delay={100}>
          <div className="mt-8 rounded-lg border border-line bg-paper p-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-navydeep">Add to any clean</p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {ADDONS.map((a) => (
                <span
                  key={a.name}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-parchment px-4 py-2 text-sm font-semibold transition-colors duration-200 hover:border-flame/60"
                >
                  {a.name} <span className="text-xs font-normal text-soot">· {a.note}</span>
                  <span className="font-display font-extrabold text-flame">+£— <PTag /></span>
                </span>
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-soot">
              Market context for setting your prices — verified from published London price lists: single oven £40–£43,
              double £63, range cooker £77, AGA from £83, hob/extractor £20–£25 (theovencleaningco.com;
              ovencleaningkensington.org).
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-ink py-16 text-paper sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionEyebrow dark>How it works</SectionEyebrow>
          <h2 className="max-w-xl font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Booked in a minute. Done in an afternoon.
          </h2>
        </Reveal>
        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <Reveal key={step.n} delay={i * 110}>
              <li className="group relative h-full rounded-lg border border-coal bg-coal/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-flame/60 sm:p-7">
                <span className="font-display text-6xl font-extrabold text-flame/30 transition-colors duration-300 group-hover:text-flame/60">
                  {step.n}
                </span>
                <h3 className="mt-3 font-display text-xl font-extrabold tracking-tight text-ember sm:text-2xl">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ash sm:text-base">{step.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function MarketQuotes() {
  return (
    <section className="bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionEyebrow>The bar we work to</SectionEyebrow>
          <h2 className="max-w-2xl font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            What a 5-star oven clean sounds like.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-soot">
            Real phrases from verified Trustpilot reviews of London oven cleaners [VERIFIED]. Not reviews of us — we're
            new, and we'd rather earn your words than borrow someone else's. This is the standard we hold ourselves to
            on every job.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FIVE_STAR_QUOTES.map((q, i) => (
            <Reveal key={i} delay={(i % 3) * 90} className="h-full">
              <figure className="flex h-full flex-col rounded-lg border border-line bg-parchment/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ember hover:shadow-[0_18px_40px_-18px_rgba(34,27,18,0.35)]">
                <StarRow />
                <blockquote className="mt-3 flex-1 font-display text-base font-semibold leading-snug tracking-tight sm:text-lg">
                  “{q.text}”
                </blockquote>
                <figcaption className="mt-4 text-xs text-soot">— {q.src}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section id="why-us" className="bg-parchment py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:gap-14">
        <div>
          <Reveal>
            <SectionEyebrow>Why The Oven Company</SectionEyebrow>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Hired for the shine. Kept for the reliability.
            </h2>
          </Reveal>
          <div className="mt-10 space-y-7">
            {WHY_ROWS.map((row, i) => (
              <Reveal key={row.title} delay={i * 80}>
                <div className="group flex gap-4 border-l-2 border-line pl-5 transition-all duration-300 hover:border-flame hover:pl-6 sm:gap-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-ink text-ember transition-colors duration-300 group-hover:bg-flame group-hover:text-ink">
                    <row.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-extrabold tracking-tight sm:text-xl">{row.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-soot sm:text-base">{row.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={150}>
          <figure className="lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-lg border-4 border-ink shadow-[0_30px_70px_-25px_rgba(34,27,18,0.6)]">
              <img
                src="https://images.pexels.com/photos/4099082/pexels-photo-4099082.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                alt="Illustrative stock photo: a technician in gloves cleaning an appliance with a spray bottle and cloth"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <figcaption className="mt-3 text-xs text-soot">
              Stock photo — replace with real photos of you and your van. <PTag>photos</PTag>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

function Guarantee() {
  return (
    <section id="guarantee" className="relative overflow-hidden bg-navydeep py-16 text-paper sm:py-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(245,241,232,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(245,241,232,0.6) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionEyebrow dark>Risk reversal</SectionEyebrow>
              <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
                The Turn-Up &amp; Shine Guarantee
              </h2>
              <p className="mt-3 inline-flex flex-wrap items-center gap-2 text-sm text-paper/80">
                <PTag>draft wording — owner sign-off needed before publishing</PTag>
              </p>
              <p className="mt-4 max-w-md text-base leading-relaxed text-paper/85">
                Booking a stranger to work in your kitchen takes trust. Put simply: if we say we'll be there, we'll be
                there — and if the clean isn't right, we make it right.
              </p>
            </div>
            <ul className="space-y-4">
              {GUARANTEE_POINTS.map((point, i) => (
                <Reveal key={point} delay={i * 90}>
                  <li className="flex items-start gap-4 rounded-lg border border-paper/15 bg-navy/40 p-5 transition-all duration-300 hover:border-ember/60 hover:-translate-y-0.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-flame text-ink">
                      <IconCheck className="h-5 w-5" />
                    </span>
                    <p className="text-sm font-medium leading-relaxed text-paper/95 sm:text-base">{point}</p>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ReviewsPlaceholder() {
  return (
    <section id="reviews" className="bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionEyebrow>Reviews</SectionEyebrow>
          <h2 className="max-w-xl font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Your words will live here.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-soot">
            We're a new business, so we have no reviews yet — and we won't invent any. After every clean we'll ask if
            you'd leave us one on Google. Until then, these frames are waiting.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <Reveal key={i} delay={i * 90} className="h-full">
              <div className="flex h-full min-h-[190px] flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-line bg-parchment/40 p-6 text-center transition-colors duration-300 hover:border-flame/50">
                <StarRow className="opacity-30" />
                <p className="text-sm font-semibold text-soot">
                  [PLACEHOLDER — paste a real Google review here: customer first name, area, appliance]
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number>(0);
  return (
    <section id="faq" className="bg-parchment py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal>
          <SectionEyebrow>Before you book</SectionEyebrow>
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">Fair questions, straight answers.</h2>
        </Reveal>
        <div className="mt-10 space-y-3">
          {FAQS.map((faq, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={faq.q} delay={i * 60}>
                <div className={`rounded-lg border transition-colors duration-300 ${isOpen ? "border-flame/60 bg-paper" : "border-line bg-paper/60 hover:border-flame/40"}`}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <span className="font-display text-base font-extrabold tracking-tight sm:text-lg">{faq.q}</span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen ? "rotate-45 border-flame bg-flame text-ink" : "border-line text-soot"
                      }`}
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                  <div className="acc-panel" data-open={isOpen}>
                    <div>
                      <p className="px-5 pb-5 text-sm leading-relaxed text-soot sm:px-6 sm:text-base">{faq.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const [appliance, setAppliance] = useState("Double oven");
  const [phone, setPhone] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    // TRACKING HOOK: fires on quote request. Wire to GA4 / Google Ads conversion.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any).dataLayer?.push({ event: "quote_request", appliance });
  };

  return (
    <section id="quote" className="relative overflow-hidden bg-ink py-16 text-paper sm:py-24">
      <div className="heat-glow pointer-events-none absolute -left-40 bottom-0 h-[480px] w-[480px] rounded-full" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.95fr]">
        <Reveal>
          <SectionEyebrow dark>Get your fixed price</SectionEyebrow>
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            60 seconds now beats a whole Saturday with the oven cleaner.
          </h2>
          <ul className="mt-6 space-y-3 text-sm text-ash sm:text-base">
            <li className="flex items-center gap-3"><IconCheck className="h-5 w-5 text-flame" /> Fixed price before we book — no extras on the day</li>
            <li className="flex items-center gap-3"><IconCheck className="h-5 w-5 text-flame" /> A confirmed two-hour arrival window</li>
            <li className="flex items-center gap-3"><IconCheck className="h-5 w-5 text-flame" /> No deposit — pay after you've checked the clean</li>
          </ul>
          <p className="mt-6 text-sm text-ash">
            Prefer to talk? <a href={PHONE_HREF} className="font-bold text-ember underline decoration-flame underline-offset-4 transition-colors hover:text-flame">Call {PHONE_DISPLAY}</a>{" "}
            <PTag>phone</PTag> — Mon–Sat, 8am–6pm <PTag>confirm hours</PTag>
          </p>
        </Reveal>
        <Reveal delay={120}>
          <div className="rounded-lg border border-coal bg-coal/70 p-6 shadow-[0_35px_80px_-30px_rgba(0,0,0,0.8)] sm:p-8">
            {submitted ? (
              <div className="flex flex-col items-center gap-4 py-8 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-flame text-ink">
                  <IconCheck className="h-8 w-8" />
                </span>
                <h3 className="font-display text-2xl font-extrabold tracking-tight text-ember">Request received — we're on it.</h3>
                <p className="max-w-sm text-sm leading-relaxed text-ash">
                  We'll text your fixed price for a <strong className="text-paper">{appliance.toLowerCase()}</strong>
                  {phone ? ` to ${phone}` : ""} within <strong className="text-paper">[X] hours</strong>{" "}
                  <PTag>confirm reply SLA</PTag>. No deposit. No obligation.
                </p>
                <a href={PHONE_HREF} className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-ember underline decoration-flame underline-offset-4">
                  <IconPhone className="h-4 w-4" /> Need it sooner? Call now
                </a>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                <p className="font-display text-lg font-extrabold tracking-tight text-ember">Get my fixed price</p>
                <div>
                  <label htmlFor="q-name" className="mb-1.5 block text-xs font-bold uppercase tracking-[0.16em] text-ash">Your name</label>
                  <input
                    id="q-name"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="e.g. Sam Taylor"
                    className="w-full rounded-md border border-coal bg-paper px-4 py-3 text-sm text-ink placeholder:text-soot/60 focus:border-flame"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="q-phone" className="mb-1.5 block text-xs font-bold uppercase tracking-[0.16em] text-ash">Mobile</label>
                    <input
                      id="q-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="07…"
                      className="w-full rounded-md border border-coal bg-paper px-4 py-3 text-sm text-ink placeholder:text-soot/60 focus:border-flame"
                    />
                  </div>
                  <div>
                    <label htmlFor="q-postcode" className="mb-1.5 block text-xs font-bold uppercase tracking-[0.16em] text-ash">Postcode</label>
                    <input
                      id="q-postcode"
                      name="postcode"
                      required
                      autoComplete="postal-code"
                      placeholder="e.g. N1 7GU"
                      className="w-full rounded-md border border-coal bg-paper px-4 py-3 text-sm uppercase text-ink placeholder:text-soot/60 focus:border-flame"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="q-appliance" className="mb-1.5 block text-xs font-bold uppercase tracking-[0.16em] text-ash">What needs cleaning?</label>
                  <select
                    id="q-appliance"
                    name="appliance"
                    value={appliance}
                    onChange={(e) => setAppliance(e.target.value)}
                    className="w-full rounded-md border border-coal bg-paper px-4 py-3 text-sm text-ink focus:border-flame"
                  >
                    <option>Single oven</option>
                    <option>Double oven</option>
                    <option>Range cooker / AGA</option>
                    <option>Oven + hob</option>
                    <option>Not sure — I'll describe it</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-2.5 rounded-md bg-flame px-6 py-4 text-base font-extrabold text-ink transition-all duration-200 hover:bg-flamedeep hover:-translate-y-0.5"
                >
                  Get my fixed price
                  <IconArrow className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
                <p className="text-center text-xs text-ash">
                  No deposit. No obligation. We only use your details to send your quote.
                  {/* TODO: wire form to email/CRM (e.g. Formspree, Zapier, or your booking system) */}
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FinalCtaAndFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navydeep text-paper">
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-14 sm:px-6 sm:pt-16">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-lg border border-paper/10 bg-navy/40 p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
                Ready for an oven you'd swear was new?
              </h2>
              <p className="mt-2 text-sm text-paper/75 sm:text-base">Same-week slots across Greater London. <PTag>confirm availability</PTag></p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={PHONE_HREF} className="inline-flex items-center justify-center gap-2.5 rounded-md bg-flame px-6 py-3.5 text-sm font-extrabold text-ink transition-all duration-200 hover:bg-flamedeep">
                <IconPhone className="h-4 w-4" /> {PHONE_DISPLAY}
              </a>
              <a href="#quote" className="inline-flex items-center justify-center gap-2 rounded-md border border-paper/40 px-6 py-3.5 text-sm font-bold text-paper transition-colors duration-200 hover:border-ember hover:text-ember">
                Get a fixed quote <IconArrow className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 md:grid-cols-[1.2fr_1fr_1fr_1.2fr]">
          <div>
            <a href="#top" className="inline-block">
              <BrandMark className="h-28 w-auto p-1.5 sm:h-32" />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/70">
              Mobile oven and appliance cleaning across London. Fixed prices, real arrival windows, and payment only
              after you've checked the clean.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-ember">Contact</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-paper/80">
              <li>
                <a href={PHONE_HREF} className="flex items-center gap-2 transition-colors hover:text-ember">
                  <IconPhone className="h-4 w-4 text-flame" /> {PHONE_DISPLAY} <PTag>phone</PTag>
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-ember">{EMAIL} <PTag>email</PTag></a>
              </li>
              <li>[REPLACE: registered address, London] <PTag>NAP</PTag></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-ember">Hours</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-paper/80">
              <li>Mon–Fri: [08:00–18:00] <PTag>hours</PTag></li>
              <li>Saturday: [09:00–17:00] <PTag>hours</PTag></li>
              <li>Sunday: [Closed]</li>
              <li className="text-xs text-paper/50">Evening slots on request — many customers book after work. [CONFIRM]</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-ember">Areas served</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {AREAS_PLACEHOLDER.map((area) => (
                <span key={area} className="rounded-full border border-paper/20 px-3 py-1 text-xs text-paper/75">{area}</span>
              ))}
              <span className="rounded-full border border-dashed border-ember/60 px-3 py-1 text-xs font-bold text-ember">
                CONFIRM LIST
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-paper/10 pt-6 text-xs text-paper/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} The Oven Company · Company No. [REPLACE] · Public liability insurance [REPLACE: policy details] ·
            VAT No. [REPLACE if registered]
          </p>
          <p>
            Logo colours sampled from the supplied brand mark (gold #ED990D, cyan #00C0E5, blue #0079BB). Before/after image is illustrative. Items marked <PTag>placeholder</PTag> must be replaced before launch.
          </p>
        </div>
      </div>
      {/* spacer for sticky mobile bar */}
      <div className="h-20 md:hidden" aria-hidden="true" />
    </footer>
  );
}

function StickyMobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-px border-t border-coal bg-coal md:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <a href={PHONE_HREF} className="flex items-center justify-center gap-2 bg-navy py-3.5 text-sm font-extrabold text-paper active:bg-navydeep">
        <IconPhone className="h-4 w-4 text-ember" /> Call now
      </a>
      <a href="#quote" className="flex items-center justify-center gap-2 bg-flame py-3.5 text-sm font-extrabold text-ink active:bg-flamedeep">
        Get fixed quote <IconArrow className="h-4 w-4" />
      </a>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* App                                                                 */
/* ------------------------------------------------------------------ */

export default function App() {
  return (
    <div className="min-h-screen bg-paper font-body text-ink">
      <a
        href="#quote"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-flame focus:px-4 focus:py-2 focus:font-bold focus:text-ink"
      >
        Skip to quote form
      </a>
      <div className="noise-layer" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <Ticker />
        <PainSection />
        <Services />
        <HowItWorks />
        <MarketQuotes />
        <WhyUs />
        <Guarantee />
        <ReviewsPlaceholder />
        <Faq />
        <QuoteForm />
      </main>
      <FinalCtaAndFooter />
      <StickyMobileBar />
    </div>
  );
}

