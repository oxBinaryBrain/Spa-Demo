"use client";
import { useState } from "react";
import { FAQS } from "@/data/content";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-24 md:py-32 bg-secondary/60 border-y border-border">
      <div className="max-w-3xl mx-auto px-6">
        <p className="text-xs tracking-[0.3em] uppercase text-primary">Good questions</p>
        <h2 className="mt-4 font-heading text-4xl md:text-5xl tracking-tight">Asked, answered.</h2>
        <div className="mt-12 divide-y divide-border border-y border-border">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-6 text-left py-5 font-heading text-lg md:text-xl hover:text-primary transition-colors cursor-pointer"
                >
                  {f.q}
                  <span className={`text-xl text-primary transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`} aria-hidden>+</span>
                </button>
                {isOpen && <p className="pb-6 pr-10 text-[15px] leading-relaxed text-muted-foreground">{f.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
