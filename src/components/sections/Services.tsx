"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Wrench, Droplets, Flame, ShowerHead, Gauge, AlertTriangle } from "lucide-react";

const services = [
  {
    num: "01",
    title: "Emergency Repairs",
    desc: "Burst pipes, major leaks, and overflows. We're there in under 2 hours — guaranteed.",
    icon: AlertTriangle,
  },
  {
    num: "02", 
    title: "Drain Cleaning",
    desc: "Stubborn clogs, slow drains, backup sewage. We clear it all with no damage to your pipes.",
    icon: Droplets,
  },
  {
    num: "03",
    title: "Water Heater Service",
    desc: "Installation, repair, and replacement. Tank, tankless, and solar systems.",
    icon: Flame,
  },
  {
    num: "04",
    title: "Pipe & Gas Fitting",
    desc: "New construction, renovations, repiping. Copper, PEX, and PVC — done right.",
    icon: Gauge,
  },
  {
    num: "05",
    title: "Fixture Installation",
    desc: "Faucets, toilets, showers, bathtubs. We install all brands, all models.",
    icon: ShowerHead,
  },
  {
    num: "06",
    title: "Maintenance Plans",
    desc: "Annual inspections, preventive care. Keep your system running problem-free.",
    icon: Wrench,
  },
];

export default function Services() {
  const containerRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<HTMLLIElement[]>([]);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    itemsRef.current.forEach((item, i) => {
      gsap.from(item, {
        scrollTrigger: {
          trigger: item,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
        y: 60,
        opacity: 0,
        duration: 0.6,
        delay: i * 0.1,
        ease: "power2.out",
      });
    });
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="services"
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
            What We Fix
          </span>
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--font-h1)",
            color: "var(--color-text)",
            marginTop: "1rem",
          }}>
            OUR SERVICES
          </h2>
        </div>

        <ol style={{
          listStyle: "none",
          margin: 0,
          padding: 0,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 350px), 1fr))",
          gap: "clamp(2rem, 5vw, 4rem)",
        }}>
          {services.map((service, i) => (
            <li
              key={service.num}
              ref={(el) => { if (el) itemsRef.current[i] = el; }}
              style={{
                position: "relative",
                padding: "clamp(1.5rem, 3vw, 2.5rem)",
                borderLeft: "1px solid rgba(255,255,255,0.1)",
                transition: "border-color 300ms",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--color-accent)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}
            >
              <span style={{
                position: "absolute",
                top: "clamp(1.5rem, 3vw, 2.5rem)",
                right: "clamp(1.5rem, 3vw, 2.5rem)",
                fontFamily: "var(--font-display)",
                fontSize: "clamp(48px, 8vw, 96px)",
                color: "var(--color-accent)",
                opacity: 0.15,
                lineHeight: 1,
              }}>
                {service.num}
              </span>

              <service.icon size={28} strokeWidth={1.5} style={{ color: "var(--color-accent)", marginBottom: "1.5rem" }} />

              <h3 style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(20px, 3vw, 28px)",
                color: "var(--color-text)",
                letterSpacing: "-0.02em",
                marginBottom: "1rem",
              }}>
                {service.title}
              </h3>

              <p style={{
                fontFamily: "var(--font-body)",
                fontSize: "var(--font-body-size)",
                color: "var(--color-muted)",
                lineHeight: 1.7,
                maxWidth: "28ch",
              }}>
                {service.desc}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}