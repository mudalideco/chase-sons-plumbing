"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function About() {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from(textRef.current, {
      scrollTrigger: { trigger: textRef.current, start: "top 80%" },
      y: 60, opacity: 0, duration: 0.8, ease: "power2.out"
    });
    gsap.from(imageRef.current, {
      scrollTrigger: { trigger: imageRef.current, start: "top 80%" },
      x: 60, opacity: 0, duration: 0.8, ease: "power2.out"
    });
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="about"
      style={{
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 500px), 1fr))",
        background: "var(--color-bg)",
      }}
    >
      <div
        ref={imageRef}
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          minHeight: "700px",
          background: `
            linear-gradient(to right, var(--color-bg) 0%, transparent 20%),
            url('https://images.unsplash.com/photo-1504328345606-18bbc8c9d7e1?w=800&q=80') center/cover no-repeat
          `,
          filter: "grayscale(30%) contrast(1.1)",
        }}
      />

      <div
        ref={textRef}
        style={{
          padding: "var(--spacing-section) clamp(2rem, 5vw, 5rem)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <span style={{
          fontFamily: "var(--font-body)",
          fontSize: "11px",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "var(--color-accent)",
          marginBottom: "1rem",
        }}>
          Our Story
        </span>

        <h2 style={{
          fontFamily: "var(--font-display)",
          fontSize: "var(--font-h1)",
          color: "var(--color-text)",
          marginBottom: "2rem",
        }}>
          THREE GENERATIONS OF PIPES
        </h2>

        <p style={{
          fontFamily: "var(--font-body)",
          fontSize: "var(--font-body-size)",
          color: "var(--color-muted)",
          lineHeight: 1.8,
          maxWidth: "45ch",
          marginBottom: "2rem",
        }}>
          Chase & Sons Plumbing started in 1982 with a simple promise: do the job right, charge fair, and leave the customer's home cleaner than when you arrived.
        </p>

        <p style={{
          fontFamily: "var(--font-body)",
          fontSize: "var(--font-body-size)",
          color: "var(--color-muted)",
          lineHeight: 1.8,
          maxWidth: "45ch",
          marginBottom: "2rem",
        }}>
          Today, we're still a family business — now with third-generation plumbers who've inherited that same commitment. We've fixed over 50,000 pipes in this area alone.
        </p>

        <div style={{ display: "flex", gap: "clamp(2rem, 5vw, 4rem)", marginTop: "1rem" }}>
          <div>
            <span style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(48px, 8vw, 72px)",
              color: "var(--color-accent)",
              display: "block",
              lineHeight: 1,
            }}>
              40+
            </span>
            <span style={{
              fontFamily: "var(--font-body)",
              fontSize: "12px",
              color: "var(--color-muted)",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
            }}>
              Years
            </span>
          </div>
          <div>
            <span style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(48px, 8vw, 72px)",
              color: "var(--color-accent)",
              display: "block",
              lineHeight: 1,
            }}>
              50K+
            </span>
            <span style={{
              fontFamily: "var(--font-body)",
              fontSize: "12px",
              color: "var(--color-muted)",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
            }}>
              Jobs Done
            </span>
          </div>
          <div>
            <span style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(48px, 8vw, 72px)",
              color: "var(--color-accent)",
              display: "block",
              lineHeight: 1,
            }}>
              100%
            </span>
            <span style={{
              fontFamily: "var(--font-body)",
              fontSize: "12px",
              color: "var(--color-muted)",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
            }}>
              Guaranteed
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}