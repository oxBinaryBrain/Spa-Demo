"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { TESTIMONIALS } from "@/data/content";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

export default function Testimonials() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const currentTestimonial = TESTIMONIALS[idx];

  const handlePrev = () => {
    setIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setIdx((i) => (i + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      className="py-28 md:py-36 bg-foreground text-background relative overflow-hidden"
      aria-roledescription="carousel"
      aria-label="Patient testimonials"
    >
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
          <Quote className="w-6 h-6" />
        </div>
        <p className="text-xs tracking-[0.3em] uppercase text-primary font-semibold">Patient Words</p>

        {/* Quote Content with Transition */}
        <div className="min-h-[160px] flex items-center justify-center my-6">
          <blockquote
            key={idx}
            className="font-heading text-2xl md:text-4xl leading-snug tracking-tight transition-all duration-500 animate-in fade-in zoom-in-95"
            aria-live="polite"
          >
            &ldquo;{currentTestimonial.quote}&rdquo;
          </blockquote>
        </div>

        {/* Author Info */}
        <div className="flex items-center justify-center gap-4 my-6">
          <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-primary/30 shadow-md">
            <Image src={currentTestimonial.avatar} alt="" fill sizes="56px" className="object-cover" />
          </div>
          <div className="text-left">
            <div className="font-heading font-medium text-lg text-background">{currentTestimonial.author}</div>
            <div className="text-xs text-background/70 tracking-wide uppercase">{currentTestimonial.role}</div>
          </div>
        </div>

        {/* Controls: Prev/Next & Indicators */}
        <div className="mt-8 flex items-center justify-center gap-6">
          <button
            onClick={handlePrev}
            className="p-2 rounded-full border border-background/20 text-background/80 hover:text-background hover:bg-background/10 transition-all cursor-pointer"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex justify-center gap-2.5" role="tablist" aria-label="Choose testimonial">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === idx}
                aria-label={`Testimonial ${i + 1} of ${TESTIMONIALS.length}`}
                onClick={() => setIdx(i)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  i === idx ? "w-8 bg-primary" : "w-2 bg-background/30 hover:bg-background/50"
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="p-2 rounded-full border border-background/20 text-background/80 hover:text-background hover:bg-background/10 transition-all cursor-pointer"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
