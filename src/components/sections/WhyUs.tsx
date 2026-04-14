"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shield, Clock, BadgeCheck, ThumbsUp } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "Licensed & Insured",
    desc: "Every plumber is licensed. Full liability insurance — always.",
  },
  {
    icon: BadgeCheck,
    title: "Guaranteed Work",
    desc: "We warranty everything we do. If it fails, we fix it free.",
  },
  {
    icon: Clock,
    title: "On-Time, Every Time",
    desc: "We show up when we say. No window — exact appointment times.",
  },
  {
    icon: ThumbsUp,
    title: "Clean & Tidy",
    desc: "We leave your home cleaner than we found it. That's a promise.",
  },
];

export default function WhyUs() {
  const containerRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    itemsRef.current.forEach((item, i) => {
      gsap.from(item, {
        scrollTrigger: { trigger: item, start: "top 85%" },
        y: 40, opacity: 0, duration: 0.5, delay: i * 0.1, ease: "power2.out"
      });
    });
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="why-us"
      style={{
        padding: "var(--spacing-section) 0",
        background: "var(--color-surface)",
      }}
    >
      <div style={{ maxWidth: "clamp(90%, 1400px, 90%)", margin: "0 auto", padding: "0 clamp(1.5rem, 5vw, 5rem)" }}>
        <div style={{ textAlign: "center", marginBottom: "clamp(3rem, 6vw, 5rem)" }}>
          <span style={{
            fontFamily: "var(--font-body)",
            fontSize: "11px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "var(--color-accent)",
          }}>
            Why Choose Us
          </span>
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--font-h1)",
            color: "var(--color-text)",
            marginTop: "1rem",
          }}>
            THE CHASE STANDARD
          </h2>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "2px",
          background: "rgba(255,255,255,0.06)",
        }}>
          {reasons.map((r, i) => (
            <div
              key={r.title}
              ref={(el) => { if (el) itemsRef.current[i] = el; }}
              style={{
                background: "var(--color-surface)",
                padding: "clamp(2rem, 4vw, 3rem)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                transition: "background 300ms",
              }}
            >
              <div style={{
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                background: "rgba(245, 197, 24, 0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "1.5rem",
              }}>
                <r.icon size={24} strokeWidth={1.5} style={{ color: "var(--color-accent)" }} />
              </div>
              <h3 style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(18px, 2vw, 22px)",
                color: "var(--color-text)",
                marginBottom: "0.75rem",
              }}>
                {r.title}
              </h3>
              <p style={{
                fontFamily: "var(--font-body)",
                fontSize: "var(--font-body-size)",
                color: "var(--color-muted)",
                lineHeight: 1.6,
              }}>
                {r.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #why-us > div > div:nth-child(3) {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 500px) {
          #why-us > div > div:nth-child(3) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}