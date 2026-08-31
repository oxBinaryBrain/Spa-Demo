import Image from "next/image";
import { TRUST_PILLS } from "@/data/content";

export default function Hero() {
  const loop = [...TRUST_PILLS, ...TRUST_PILLS];
  return (
    <section className="relative min-h-screen flex items-end overflow-hidden">
      <Image src="/images/hero/hero.webp" alt="" fill priority className="object-cover" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(24,17,15,0.30) 0%, rgba(24,17,15,0.12) 45%, rgba(24,17,15,0.78) 100%)" }} />
      <div className="relative max-w-7xl mx-auto px-6 pb-28 pt-40 text-[#f7f2ea] w-full">
        <p className="text-xs tracking-[0.35em] uppercase text-white/75">Est. 2014 · Bandra West, Mumbai</p>
        <h1 className="mt-6 font-heading text-5xl md:text-7xl leading-[1.08] tracking-tight max-w-2xl">
          Look like you,<br />only better rested.
        </h1>
        <p className="mt-6 text-lg max-w-md text-white/85 leading-relaxed">
          Physician-led aesthetic medicine in a quiet sanctuary on Turner Road. No pressure, no packages — just honest advice and careful hands.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <a href="#contact" className="inline-flex h-12 px-8 items-center rounded-full bg-[#f7f2ea] text-[#221a18] font-medium hover:bg-primary hover:text-primary-foreground transition-colors">Book a consultation</a>
          <a href="tel:+919820034567" className="inline-flex h-12 px-8 items-center rounded-full text-white border border-white/35 hover:bg-white/10 transition-colors">+91 98200 34567</a>
        </div>
      </div>
      <div className="absolute bottom-0 inset-x-0 overflow-hidden border-t border-white/15 bg-black/20 backdrop-blur-sm">
        <div className="marquee-track flex gap-12 py-3.5 whitespace-nowrap text-[13px] tracking-wide text-white/85">
          {loop.map((t, i) => (
            <span key={i} className="inline-flex items-center gap-3">
              <span className="w-1 h-1 rounded-full bg-white/60" /> {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
