"use client";
import { useState } from "react";
import { MapPin, Clock, Phone, Navigation, CheckCircle2, X, Calendar, Sparkles, ShieldCheck } from "lucide-react";
import { SERVICES } from "@/data/content";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: SERVICES[0]?.title || "General Consultation",
    date: "",
    timeSlot: "Morning (10 AM - 1 PM)",
    goals: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative bg-background">
      {/* Submission Success Modal */}
      {submitted && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/85 backdrop-blur-md animate-in fade-in duration-300">
          <div className="relative w-full max-w-lg bg-card border border-border p-8 rounded-3xl shadow-2xl text-center flex flex-col items-center">
            <button
              onClick={() => setSubmitted(false)}
              className="absolute top-5 right-5 text-muted-foreground hover:text-foreground p-1.5 rounded-full hover:bg-background transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-5">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 className="font-heading text-3xl font-normal">Appointment Requested</h3>
            <p className="mt-3 text-base text-muted-foreground leading-relaxed">
              Thank you, <span className="font-medium text-foreground">{formData.name || "valued patient"}</span>! We have received your request for <span className="font-semibold text-primary">{formData.service}</span>.
            </p>
            <div className="mt-4 p-4 rounded-xl bg-background border border-border w-full text-left text-sm space-y-1.5 text-muted-foreground">
              <p className="flex items-center gap-2"><Calendar className="w-4 h-4 text-primary" /> <strong className="text-foreground">Preferred Time:</strong> {formData.date || "Next Available"} ({formData.timeSlot})</p>
              <p className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-primary" /> <strong className="text-foreground">Confirmation:</strong> Sent to {formData.email}</p>
            </div>
            <button
              onClick={() => {
                setSubmitted(false);
                setFormData({
                  name: "",
                  email: "",
                  phone: "",
                  service: SERVICES[0]?.title || "General Consultation",
                  date: "",
                  timeSlot: "Morning (10 AM - 1 PM)",
                  goals: "",
                });
              }}
              className="mt-6 w-full py-3.5 rounded-full bg-foreground text-background font-medium text-base hover:bg-primary hover:text-primary-foreground transition-all cursor-pointer shadow-md"
            >
              Done &amp; Return to Page
            </button>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-stretch">
        {/* Left Column: Location & Concierge Card */}
        <div className="rounded-3xl bg-card border border-border p-8 md:p-12 flex flex-col justify-between shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

          <div>
            <div className="flex items-center gap-2 text-xs tracking-[0.3em] uppercase text-primary font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Concierge Desk</span>
            </div>
            <h2 className="mt-4 font-heading text-4xl md:text-5xl tracking-tight font-light">
              Reserve your <span className="italic font-normal">consultation</span>
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed text-base">
              Begin your aesthetic journey with a confidential 1-on-1 skin evaluation with our board-certified dermatologists. We confirm appointments within 1 business hour.
            </p>
          </div>

          {/* Interactive Sanctuary Card */}
          <div className="mt-10 rounded-2xl bg-background border border-border p-6 relative overflow-hidden shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="text-sm font-semibold uppercase tracking-wider text-foreground">Mumbai Sanctuary</span>
              </div>
              <a
                href="https://maps.google.com/?q=Turner+Road+Bandra+West+Mumbai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline font-semibold"
              >
                <Navigation className="w-3.5 h-3.5" /> Get Directions
              </a>
            </div>

            <div className="space-y-4 pt-4 border-t border-border/80 text-sm md:text-base">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Turner Road, Bandra West</p>
                  <p className="text-sm text-muted-foreground">Mumbai, Maharashtra 400050</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Monday – Saturday: 10:00 AM – 7:00 PM</p>
                  <p className="text-sm text-muted-foreground">Sunday: By Special Appointment</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                <div>
                  <a href="tel:+919820034567" className="font-semibold text-foreground hover:text-primary transition-colors text-base">
                    +91 98200 34567
                  </a>
                  <p className="text-sm text-muted-foreground">Direct Patient Line &amp; WhatsApp</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Enhanced Appointment Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-card border border-border p-8 md:p-12 flex flex-col gap-6 shadow-sm"
        >
          <div>
            <h3 className="font-heading text-3xl font-light">Request an Appointment</h3>
            <p className="text-sm text-muted-foreground mt-1.5">Complimentary initial consult for all first-time patients.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-foreground">Full Name *</span>
              <input
                required
                type="text"
                name="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Ananya Roy"
                autoComplete="name"
                className="mt-2 w-full h-12 px-4 rounded-xl bg-background border border-input focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm font-medium text-foreground transition-all"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-foreground">Email Address *</span>
              <input
                required
                type="email"
                name="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="ananya@example.com"
                autoComplete="email"
                className="mt-2 w-full h-12 px-4 rounded-xl bg-background border border-input focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm font-medium text-foreground transition-all"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-foreground">Phone Number *</span>
              <input
                required
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 98765 43210"
                autoComplete="tel"
                className="mt-2 w-full h-12 px-4 rounded-xl bg-background border border-input focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm font-medium text-foreground transition-all"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-foreground">Interested Treatment</span>
              <select
                name="service"
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="mt-2 w-full h-12 px-4 rounded-xl bg-background border border-input focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm font-medium text-foreground transition-all cursor-pointer"
              >
                {SERVICES.map((s) => (
                  <option key={s.title} value={s.title}>
                    {s.title} ({s.price})
                  </option>
                ))}
                <option value="General Derm Consultation">General Derm Consultation</option>
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-foreground">Preferred Date</span>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="mt-2 w-full h-12 px-4 rounded-xl bg-background border border-input focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm font-medium text-foreground transition-all cursor-pointer"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-foreground">Preferred Time Slot</span>
              <select
                name="timeSlot"
                value={formData.timeSlot}
                onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                className="mt-2 w-full h-12 px-4 rounded-xl bg-background border border-input focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm font-medium text-foreground transition-all cursor-pointer"
              >
                <option value="Morning (10 AM - 1 PM)">Morning (10 AM - 1 PM)</option>
                <option value="Afternoon (1 PM - 4 PM)">Afternoon (1 PM - 4 PM)</option>
                <option value="Evening (4 PM - 7 PM)">Evening (4 PM - 7 PM)</option>
              </select>
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-foreground">Specific Skin Concerns / Questions</span>
            <textarea
              rows={3}
              name="goals"
              value={formData.goals}
              onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
              placeholder="Tell us any specific concerns, medical history, or questions..."
              className="mt-2 w-full px-4 py-3 rounded-xl bg-background border border-input focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm font-medium text-foreground resize-none transition-all"
            />
          </label>

          <button
            type="submit"
            className="mt-2 h-14 rounded-full bg-foreground text-background font-medium text-base hover:bg-primary hover:text-primary-foreground transition-all cursor-pointer shadow-md hover:shadow-lg active:scale-[0.99]"
          >
            Confirm Appointment Request
          </button>

          <p className="text-xs text-muted-foreground leading-relaxed text-center">
            🔒 Strictly confidential. Your details are accessed only by our medical concierge team.
          </p>
        </form>
      </div>
    </section>
  );
}
