"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from(containerRef.current, {
      opacity: 0, duration: 0.8, ease: "power2.out"
    });
  }, { scope: containerRef });

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      id="cta"
      style={{
        padding: "var(--spacing-section) 0",
        background: "var(--color-bg)",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: "clamp(90%, 1400px, 90%)", margin: "0 auto", padding: "0 clamp(1.5rem, 5vw, 5rem)" }}>
        <h2 style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(48px, 10vw, 120px)",
          color: "var(--color-text)",
          lineHeight: 1,
          marginBottom: "1rem",
        }}>
          READY TO FIX IT?
        </h2>
        <p style={{
          fontFamily: "var(--font-body)",
          fontSize: "var(--font-body-size)",
          color: "var(--color-muted)",
          marginBottom: "clamp(2rem, 5vw, 3rem)",
        }}>
          Don't let a small problem become a big bill. Call us today.
        </p>
        <button
          onClick={scrollToContact}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "12px",
            fontFamily: "var(--font-body)",
            fontSize: "clamp(14px, 1.5vw, 16px)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--color-bg)",
            background: "var(--color-accent)",
            border: "none",
            padding: "clamp(16px, 2.5vw, 22px) clamp(32px, 5vw, 48px)",
            cursor: "pointer",
            transition: "opacity 200ms, transform 200ms",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.85"; e.currentTarget.style.transform = "translateY(-2px)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateY(0)"; }}
        >
          Get Started
          <ArrowRight size={20} strokeWidth={2} />
        </button>
      </div>
    </section>
  );
}