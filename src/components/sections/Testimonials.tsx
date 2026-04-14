"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "They showed up on time, fixed the problem in under an hour, and the price was exactly what they quoted. No surprises, no upsells. That's rare.",
    name: "Michael R.",
    location: "Local Homeowner",
  },
  {
    quote: "I've used Chase & Sons for 15 years. They're the only plumbers I trust in this area. Professional, clean, knowledgeable.",
    name: "Sarah K.",
    location: "Property Manager",
  },
  {
    quote: "Emergency call on a Sunday night. They were here in 45 minutes and had us back up and running. Incredible service.",
    name: "David L.",
    location: "Local Resident",
  },
];

export default function Testimonials() {
  const containerRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    itemsRef.current.forEach((item, i) => {
      gsap.from(item, {
        scrollTrigger: { trigger: item, start: "top 85%" },
        y: 40, opacity: 0, duration: 0.6, delay: i * 0.15, ease: "power2.out"
      });
    });
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="testimonials"
      style={{
        padding: "var(--spacing-section) 0",
        background: "var(--color-bg)",
      }}
    >
      <div style={{ maxWidth: "clamp(90%, 1400px, 90%)", margin: "0 auto", padding: "0 clamp(1.5rem, 5vw, 5rem)" }}>
        <div style={{ marginBottom: "clamp(3rem, 6vw, 5rem)" }}>
          <span style={{
            fontFamily: "var(--font-body)",
            fontSize: "11px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "var(--color-accent)",
          }}>
            What People Say
          </span>
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--font-h1)",
            color: "var(--color-text)",
            marginTop: "1rem",
          }}>
            WORD OF MOUTH
          </h2>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
          gap: "clamp(2rem, 4vw, 3rem)",
        }}>
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              ref={(el) => { if (el) itemsRef.current[i] = el; }}
              style={{
                padding: "clamp(1.5rem, 3vw, 2rem)",
                borderLeft: "2px solid var(--color-accent)",
              }}
            >
              <div style={{ display: "flex", gap: "2px", marginBottom: "1.5rem" }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} strokeWidth={1.5} fill="var(--color-accent)" style={{ color: "var(--color-accent)" }} />
                ))}
              </div>
              <blockquote style={{
                fontFamily: "var(--font-body)",
                fontSize: "var(--font-body-size)",
                color: "var(--color-text)",
                lineHeight: 1.7,
                fontStyle: "italic",
                marginBottom: "1.5rem",
              }}>
                "{t.quote}"
              </blockquote>
              <cite style={{
                fontFamily: "var(--font-body)",
                fontSize: "13px",
                color: "var(--color-muted)",
                fontStyle: "normal",
              }}>
                <strong style={{ color: "var(--color-text)" }}>{t.name}</strong>
                <br />
                {t.location}
              </cite>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}