"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const steps = [
  { num: "01", title: "Call Us", desc: "You call or book online. We answer 24/7." },
  { num: "02", title: "We Arrive", desc: "Our plumber arrives at your scheduled time." },
  { num: "03", title: "We Diagnose", desc: "We find the root cause, explain options, give you a quote." },
  { num: "04", title: "We Fix", desc: "We do the work right — then clean up after ourselves." },
  { num: "05", title: "We Guarantee", desc: "We warranty the work. You're 100% satisfied." },
];

export default function Process() {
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
      id="process"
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
            How It Works
          </span>
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--font-h1)",
            color: "var(--color-text)",
            marginTop: "1rem",
          }}>
            OUR PROCESS
          </h2>
        </div>

        <div style={{
          position: "relative",
          paddingLeft: "clamp(2rem, 5vw, 4rem)",
        }}>
          <div style={{
            position: "absolute",
            left: "clamp(1rem, 2.5vw, 2rem)",
            top: 0,
            bottom: 0,
            width: "1px",
            background: "var(--color-accent)",
            opacity: 0.3,
          }} />

          {steps.map((step, i) => (
            <div
              key={step.num}
              ref={(el) => { if (el) itemsRef.current[i] = el; }}
              style={{
                position: "relative",
                padding: "clamp(1.5rem, 3vw, 2.5rem) 0 clamp(1.5rem, 3vw, 2.5rem)",
                display: "flex",
                alignItems: "flex-start",
                gap: "clamp(1.5rem, 4vw, 3rem)",
              }}
            >
              <span style={{
                position: "absolute",
                left: "clamp(-2rem, -5vw, -4rem)",
                width: "clamp(12px, 2vw, 16px)",
                height: "clamp(12px, 2vw, 16px)",
                borderRadius: "50%",
                background: "var(--color-accent)",
                transform: "translateX(calc(-50% + clamp(1rem, 2.5vw, 2rem)))",
              }} />
              <span style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(32px, 6vw, 56px)",
                color: "var(--color-accent)",
                lineHeight: 1,
                minWidth: "clamp(60px, 10vw, 80px)",
              }}>
                {step.num}
              </span>
              <div>
                <h3 style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(20px, 3vw, 28px)",
                  color: "var(--color-text)",
                  marginBottom: "0.5rem",
                }}>
                  {step.title}
                </h3>
                <p style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "var(--font-body-size)",
                  color: "var(--color-muted)",
                  lineHeight: 1.6,
                }}>
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}