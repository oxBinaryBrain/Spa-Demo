import { FOOTER_LINKS } from "@/data/content";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        <div>
          <h2 className="font-heading text-xl">Lumière</h2>
          <p className="mt-3 text-sm text-background/60 max-w-xs leading-relaxed">Physician-led aesthetic medicine in Bandra West, Mumbai since 2014.</p>
        </div>
        {Object.entries(FOOTER_LINKS).map(([title, items]) => (
          <div key={title}>
            <h3 className="text-xs uppercase tracking-[0.25em] text-background/50">{title}</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {items.map(item => (
                <li key={item} className="text-background/70">{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-background/50">
        <span>© 2026 Lumière Med Spa & Wellness · Mumbai, India</span>
        <div className="flex gap-6">
          <span>Privacy</span>
          <span>Terms</span>
        </div>
      </div>
    </footer>
  );
}
