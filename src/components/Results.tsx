"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { RESULTS } from "@/data/content";

function BeforeAfter({ before, after }: { before: string; after: string }) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!dragging.current || !ref.current) return;
      const r = ref.current.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      setPos(Math.min(95, Math.max(5, x)));
    };
    const onUp = () => (dragging.current = false);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="relative aspect-[4/5] rounded-lg overflow-hidden select-none touch-none border border-border bg-card"
      onPointerDown={(e) => {
        dragging.current = true;
        const r = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
        setPos(Math.min(95, Math.max(5, ((e.clientX - r.left) / r.width) * 100)));
      }}
    >
      <Image src={after} alt="After treatment" fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" draggable={false} />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
        <div className="absolute inset-0 aspect-[4/5] min-w-full h-full">
          <Image src={before} alt="Before treatment" fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" draggable={false} />
        </div>
      </div>
      <span className="absolute top-3 left-3 px-2.5 py-1 text-[11px] tracking-wider uppercase rounded-full bg-background/90 text-foreground">Before</span>
      <span className="absolute top-3 right-3 px-2.5 py-1 text-[11px] tracking-wider uppercase rounded-full bg-foreground/85 text-background">After</span>
      <div className="ba-handle" style={{ left: `${pos}%` }} />
    </div>
  );
}

export default function Results() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Injectables", "Laser & Skin", "Body & Wellness"];

  const filteredResults = activeCategory === "All"
    ? RESULTS
    : RESULTS.filter(r => r.category === activeCategory);

  return (
    <section id="results" className="py-24 md:py-32 bg-card border-y border-border">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-xs tracking-[0.3em] uppercase text-primary font-semibold">Before &amp; after</p>
        <div className="mt-4 grid md:grid-cols-[auto_1fr] gap-6 md:items-end">
          <h2 className="font-heading text-4xl md:text-5xl tracking-tight">Actual patients.<br />Unretouched photos.</h2>
          <p className="max-w-sm text-sm text-muted-foreground leading-relaxed md:justify-self-end">Drag the divider. Every photo was taken in our office under the same lighting, with written consent. Results vary — yours will be discussed honestly before we begin.</p>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-10 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-300 cursor-pointer ${
                activeCategory === cat
                  ? "bg-foreground text-background shadow-sm"
                  : "bg-background/80 text-muted-foreground hover:text-foreground border border-border hover:border-foreground/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 transition-all duration-300">
          {filteredResults.map(r => (
            <div key={r.name} className="group transition-all duration-300">
              <BeforeAfter before={r.before} after={r.after} />
              <div className="mt-3.5 flex items-baseline justify-between">
                <h4 className="font-heading font-medium text-base group-hover:text-primary transition-colors">{r.name}</h4>
                <span className="text-[10px] uppercase tracking-wider text-muted-foreground/80 px-2 py-0.5 rounded bg-background border border-border">{r.category}</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{r.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
