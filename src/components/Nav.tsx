"use client";
import { NAV } from "@/data/content";
import { useEffect, useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav className="fixed top-0 inset-x-0 z-50 transition-all duration-300">
        <div
          className={`mx-auto max-w-7xl px-6 h-20 flex items-center justify-between transition-all duration-300 ${
            scrolled
              ? "bg-background/85 backdrop-blur-md border-b border-border shadow-sm h-16"
              : "bg-gradient-to-b from-black/40 to-transparent"
          }`}
        >
          {/* Logo */}
          <a href="#" className="font-heading text-2xl tracking-tight flex items-center gap-2 group">
            <span className="italic font-normal">Lumière</span>
            <span className="text-xs uppercase tracking-[0.25em] text-primary opacity-90 group-hover:opacity-100 transition-opacity">
              MedSpa
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-9 text-sm font-medium">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-foreground/80 hover:text-primary transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary hover:after:w-full after:transition-all"
              >
                {n.label}
              </a>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="hidden md:inline-flex h-11 px-7 items-center justify-center rounded-full bg-foreground text-background text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer"
            >
              Book Consult
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-foreground/80 hover:text-foreground focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Slide-down Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl pt-24 px-6 md:hidden flex flex-col justify-between pb-12 animate-in fade-in slide-in-from-top duration-300">
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-border">
              <span className="text-xs uppercase tracking-[0.25em] text-primary font-semibold flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" /> Navigation Menu
              </span>
            </div>
            <div className="flex flex-col gap-5 text-xl font-heading">
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-primary transition-colors flex items-center justify-between py-2 border-b border-border/40"
                >
                  <span>{n.label}</span>
                  <span className="text-xs font-sans text-muted-foreground">→</span>
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full h-13 flex items-center justify-center rounded-full bg-foreground text-background font-medium text-base hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              Book Consult
            </a>
            <p className="text-center text-xs text-muted-foreground">
              Turner Road, Bandra West, Mumbai · +91 98200 34567
            </p>
          </div>
        </div>
      )}
    </>
  );
}
