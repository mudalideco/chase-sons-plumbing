"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const images = [
  "https://images.unsplash.com/photo-1585704032915-4c38a1c7134a?w=600&q=80",
  "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7e1?w=600&q=80",
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  "https://images.unsplash.com/photo-1581244272959-fc1cc3c2e5e4?w=600&q=80",
  "https://images.unsplash.com/photo-1590334940247-aa8336e9a2d1?w=600&q=80",
  "https://images.unsplash.com/photo-1585771724684-38269d1f23e0?w=600&q=80",
];

export default function Gallery() {
  const containerRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    itemsRef.current.forEach((item, i) => {
      gsap.from(item, {
        scrollTrigger: { trigger: item, start: "top 90%" },
        y: 60, opacity: 0, duration: 0.6, delay: i * 0.1, ease: "power2.out"
      });
    });
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="gallery"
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
            Our Work
          </span>
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--font-h1)",
            color: "var(--color-text)",
            marginTop: "1rem",
          }}>
            PROJECTS
          </h2>
        </div>

        <div style={{
          columnCount: 3,
          columnGap: "clamp(1rem, 2vw, 2rem)",
        }}>
          {images.map((src, i) => (
            <div
              key={i}
              ref={(el) => { if (el) itemsRef.current[i] = el; }}
              style={{
                breakInside: "avoid",
                marginBottom: "clamp(1rem, 2vw, 2rem)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <img
                src={src}
                alt={`Plumbing project ${i + 1}`}
                className="img-technical"
                loading="lazy"
                style={{
                  width: "100%",
                  display: "block",
                  transition: "transform 400ms ease",
                }}
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #gallery > div > div:nth-child(3) { columnCount: 2 !important; }
        }
        @media (max-width: 500px) {
          #gallery > div > div:nth-child(3) { columnCount: 1 !important; }
        }
      `}</style>
    </section>
  );
}