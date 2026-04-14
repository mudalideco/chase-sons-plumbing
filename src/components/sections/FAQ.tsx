"use client";
import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How fast can you respond?",
    a: "For emergencies, we're there in under 2 hours — guaranteed. Standard appointments are available same-day or next-day.",
  },
  {
    q: "Do you offer free estimates?",
    a: "Yes. Every job starts with a free diagnostic and quote. We explain the problem and your options before any work begins.",
  },
  {
    q: "What areas do you serve?",
    a: "We serve the entire metro area and surrounding counties. Call us to confirm we service your location.",
  },
  {
    q: "Are your plumbers licensed?",
    a: "Every technician is fully licensed, bonded, and insured. We're happy to provide credentials on request.",
  },
  {
    q: "What payment do you accept?",
    a: "We accept all major credit cards, checks, and cash. We'll also set you up on a maintenance plan if preferred.",
  },
  {
    q: "Is there a warranty?",
    a: "Yes. All our work is warrantied. If something fails related to our repair, we fix it free — no questions.",
  },
];

export default function FAQ() {
  const containerRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
  }, { scope: containerRef });

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section
      ref={containerRef}
      id="faq"
      style={{
        padding: "var(--spacing-section) 0",
        background: "var(--color-bg)",
      }}
    >
      <div style={{ maxWidth: "clamp(90%, 900px, 90%)", margin: "0 auto", padding: "0 clamp(1.5rem, 5vw, 5rem)" }}>
        <div style={{ marginBottom: "clamp(3rem, 6vw, 5rem)" }}>
          <span style={{
            fontFamily: "var(--font-body)",
            fontSize: "11px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "var(--color-accent)",
          }}>
            Common Questions
          </span>
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--font-h1)",
            color: "var(--color-text)",
            marginTop: "1rem",
          }}>
            FAQ
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {faqs.map((faq, i) => (
            <details
              key={i}
              open={openIndex === i}
              style={{
                borderBottom: "1px solid rgba(255,255,255,0.1)",
                padding: "clamp(1rem, 2vw, 1.5rem) 0",
              }}
            >
              <summary
                onClick={(e) => { e.preventDefault(); toggle(i); }}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  cursor: "pointer",
                  listStyle: "none",
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(16px, 2vw, 22px)",
                  color: "var(--color-text)",
                  paddingRight: "1rem",
                }}
              >
                <span>{faq.q}</span>
                <ChevronDown 
                  size={20} 
                  strokeWidth={1.5} 
                  style={{ 
                    color: "var(--color-accent)",
                    transform: openIndex === i ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 300ms",
                  }} 
                />
              </summary>
              <p style={{
                fontFamily: "var(--font-body)",
                fontSize: "var(--font-body-size)",
                color: "var(--color-muted)",
                lineHeight: 1.7,
                marginTop: "1rem",
                maxWidth: "50ch",
              }}>
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}