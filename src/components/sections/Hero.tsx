"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Phone, Clock, Zap } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const phoneRef = useRef<HTMLAnchorElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from(titleRef.current, { y: 100, opacity: 0, duration: 0.8, ease: "power3.out" })
      .from(subRef.current, { y: 40, opacity: 0, duration: 0.6, ease: "power2.out" }, "-=0.4")
      .from(phoneRef.current, { y: 30, opacity: 0, duration: 0.5, ease: "power2.out" }, "-=0.3");
  }, { scope: containerRef });

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      id="hero"
      style={{
        position: "relative",
        height: "100vh",
        minHeight: "700px",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Background Image - using a placeholder gradient as CSS fallback */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `
            linear-gradient(to bottom, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.7) 50%, rgba(10,10,10,0.95) 100%),
            url('https://images.unsplash.com/photo-1585704032915-4c38a1c7134a?w=1920&q=80') center/cover no-repeat
          `,
          filter: "grayscale(20%) contrast(1.1)",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "1px",
          height: "60%",
          background: "linear-gradient(to bottom, transparent, var(--color-accent), transparent)",
          opacity: 0.3,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "clamp(90%, 1400px, 90%)",
          margin: "0 auto",
          padding: "0 clamp(1.5rem, 5vw, 5rem)",
        }}
      >
        <div style={{ marginBottom: "clamp(1rem, 3vw, 2rem)" }}>
          <span style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            fontFamily: "var(--font-body)",
            fontSize: "clamp(11px, 1vw, 13px)",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "var(--color-accent)",
            marginBottom: "1rem",
          }}>
            <Zap size={14} strokeWidth={1.5} />
            Emergency Service Available
          </span>
        </div>

        <h1
          ref={titleRef}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--font-hero)",
            color: "var(--color-text)",
            lineHeight: 0.95,
            letterSpacing: "-0.02em",
            marginBottom: "clamp(1.5rem, 3vw, 2rem)",
            maxWidth: "15ch",
          }}
        >
          YOUR PIPES{' '}
          <span style={{ color: "var(--color-accent)" }}>ARE</span>{' '}
          OUR PROBLEM
        </h1>

        <p
          ref={subRef}
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(14px, 1.5vw, 18px)",
            color: "var(--color-muted)",
            maxWidth: "35ch",
            lineHeight: 1.6,
            marginBottom: "clamp(2rem, 5vw, 3rem)",
          }}
        >
          Master plumbers with 20+ years experience. We fix it right the first time — no callbacks, no mess.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "clamp(1rem, 3vw, 2rem)", alignItems: "center" }}>
          <a
            ref={phoneRef}
            href="tel:+15551234567"
            onClick={scrollToContact}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "12px",
              fontFamily: "var(--font-display)",
              fontSize: "clamp(28px, 4vw, 48px)",
              color: "var(--color-text)",
              textDecoration: "none",
              letterSpacing: "-0.02em",
              transition: "color 200ms",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-accent)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-text)")}
          >
            <Phone size={28} strokeWidth={1.5} style={{ color: "var(--color-accent)" }} />
            (555) 123-4567
          </a>

          <button
            onClick={scrollToContact}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              fontFamily: "var(--font-body)",
              fontSize: "clamp(12px, 1.2vw, 14px)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--color-bg)",
              background: "var(--color-accent)",
              border: "none",
              padding: "clamp(14px, 2vw, 18px) clamp(24px, 4vw, 36px)",
              cursor: "pointer",
              transition: "opacity 200ms, transform 200ms",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.85"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            Book Service
            <ArrowRight size={18} strokeWidth={2} />
          </button>
        </div>

        <div style={{
          position: "absolute",
          bottom: "clamp(2rem, 5vw, 4rem)",
          left: "clamp(1.5rem, 5vw, 5rem)",
          display: "flex",
          gap: "clamp(2rem, 5vw, 4rem)",
          fontFamily: "var(--font-body)",
          fontSize: "clamp(11px, 1vw, 13px)",
          color: "var(--color-muted)",
        }}>
          <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Clock size={14} strokeWidth={1.5} />
            24/7 Emergency
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Zap size={14} strokeWidth={1.5} />
            Same-Day Repairs
          </span>
        </div>
      </div>
    </section>
  );
}