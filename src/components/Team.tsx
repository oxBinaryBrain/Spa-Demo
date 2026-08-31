import Image from "next/image";
import { TEAM } from "@/data/content";
import { Award, Stethoscope } from "lucide-react";

export default function Team() {
  return (
    <section id="team" className="py-24 md:py-32 bg-card border-y border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-[1fr_auto] gap-6 items-end pb-8 border-b border-border">
          <div>
            <div className="flex items-center gap-2 text-xs tracking-[0.3em] uppercase text-primary font-semibold">
              <Stethoscope className="w-3.5 h-3.5" />
              <span>Medical Practitioners</span>
            </div>
            <h2 className="mt-3 font-heading text-4xl md:text-5xl tracking-tight font-light">
              You&apos;ll know exactly <span className="italic font-normal">who treats you</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm text-muted-foreground leading-relaxed md:text-right">
            Every injection and laser treatment is performed strictly by board-certified doctors &amp; credentialed practitioners — never rotating staff.
          </p>
        </div>

        {/* Team Cards Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM.slice(0, 4).map((m) => (
            <div
              key={m.name}
              className="group rounded-2xl bg-background border border-border overflow-hidden hover:border-primary/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Photo Aspect Container */}
                <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
                  <Image
                    src={m.img}
                    alt={m.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-70 group-hover:opacity-40 transition-opacity" />
                  <span className="absolute bottom-3 left-4 px-3 py-1 text-[11px] font-medium tracking-wide uppercase rounded-full bg-background/90 backdrop-blur-md text-foreground shadow-sm flex items-center gap-1.5">
                    <Award className="w-3 h-3 text-primary" /> {m.role}
                  </span>
                </div>

                {/* Info Area */}
                <div className="p-6">
                  <h3 className="font-heading text-xl font-medium group-hover:text-primary transition-colors">
                    {m.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed font-medium">
                    {m.note}
                  </p>
                </div>
              </div>

              {/* Consultation CTA */}
              <div className="px-6 pb-6 pt-0">
                <a
                  href="#contact"
                  className="w-full py-2.5 rounded-full border border-border text-xs font-medium text-center flex items-center justify-center gap-1.5 hover:bg-foreground hover:text-background transition-all duration-300"
                >
                  <span>Book with {m.name.split(" ")[0]}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
