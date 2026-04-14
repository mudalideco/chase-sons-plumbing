"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin } from "lucide-react";

const areas = [
  { city: "Downtown", zip: "55501" },
  { city: "Westside", zip: "55502" },
  { city: "Eastside", zip: "55503" },
  { city: "North County", zip: "55504" },
  { city: "South Hills", zip: "55505" },
  { city: "Surrounding Areas", zip: "55510+" },
];

export default function Areas() {
  const containerRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    itemsRef.current.forEach((item, i) => {
      gsap.from(item, {
        scrollTrigger: { trigger: item, start: "top 85%" },
        y: 30, opacity: 0, duration: 0.5, delay: i * 0.08, ease: "power2.out"
      });
    });
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="areas"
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
            Service Area
          </span>
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--font-h1)",
            color: "var(--color-text)",
            marginTop: "1rem",
          }}>
            WE COME TO YOU
          </h2>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "2px",
          background: "rgba(255,255,255,0.06)",
        }}>
          {areas.map((area, i) => (
            <div
              key={area.city}
              ref={(el) => { if (el) itemsRef.current[i] = el; }}
              style={{
                background: "var(--color-surface)",
                padding: "clamp(1.5rem, 3vw, 2.5rem)",
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                transition: "background 300ms",
              }}
            >
              <MapPin size={20} strokeWidth={1.5} style={{ color: "var(--color-accent)" }} />
              <div>
                <span style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(18px, 2vw, 24px)",
                  color: "var(--color-text)",
                  display: "block",
                }}>
                  {area.city}
                </span>
                <span style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "12px",
                  color: "var(--color-muted)",
                }}>
                  {area.zip}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #areas > div > div:nth-child(3) {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 500px) {
          #areas > div > div:nth-child(3) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}