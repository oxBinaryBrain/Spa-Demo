import Image from "next/image";
import { SERVICES } from "@/data/content";
import { Sparkles, ArrowUpRight } from "lucide-react";

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-[1fr_auto] gap-6 items-end pb-8 border-b border-border">
          <div>
            <div className="flex items-center gap-2 text-xs tracking-[0.3em] uppercase text-primary font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Treatment Menu</span>
            </div>
            <h2 className="mt-3 font-heading text-4xl md:text-5xl tracking-tight font-light">
              Treatments, <span className="italic font-normal">priced plainly</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm text-muted-foreground leading-relaxed md:text-right">
            Every treatment begins with a 1-on-1 dermatologist consult. If a procedure isn&apos;t right for your skin, we&apos;ll say so.
          </p>
        </div>

        {/* Treatment Menu Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className="group rounded-2xl bg-card border border-border overflow-hidden hover:border-primary/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image Container with Hover Zoom */}
                <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                  <Image
                    src={s.img}
                    alt={s.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  <span className="absolute bottom-3 left-4 px-3 py-1 text-xs font-semibold rounded-full bg-background/90 backdrop-blur-md text-foreground shadow-sm">
                    {s.price}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-heading text-xl font-medium group-hover:text-primary transition-colors">
                      {s.title}
                    </h3>
                    <a
                      href="#contact"
                      className="p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-background transition-colors"
                      aria-label={`Book ${s.title}`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>

              {/* Bottom Card Footer CTA */}
              <div className="px-6 pb-6 pt-2">
                <a
                  href="#contact"
                  className="w-full py-2.5 rounded-full border border-border text-xs font-medium text-center flex items-center justify-center gap-1.5 group-hover:bg-foreground group-hover:text-background group-hover:border-foreground transition-all duration-300"
                >
                  <span>Reserve Consultation</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
