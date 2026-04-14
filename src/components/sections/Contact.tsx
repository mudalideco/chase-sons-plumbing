"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Phone, Mail, MapPin, Clock, ArrowRight, Send } from "lucide-react";

export default function Contact() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from(containerRef.current, {
      opacity: 0, y: 40, duration: 0.8, ease: "power2.out"
    });
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="contact"
      style={{
        padding: "var(--spacing-section) 0",
        background: "var(--color-surface)",
      }}
    >
      <div style={{ maxWidth: "clamp(90%, 1400px, 90%)", margin: "0 auto", padding: "0 clamp(1.5rem, 5vw, 5rem)" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr",
          gap: "clamp(3rem, 8vw, 8rem)",
        }}>
          <div>
            <span style={{
              fontFamily: "var(--font-body)",
              fontSize: "11px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--color-accent)",
            }}>
              Get In Touch
            </span>
            <h2 style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--font-h1)",
              color: "var(--color-text)",
              marginTop: "1rem",
              marginBottom: "2rem",
            }}>
              CALL US NOW
            </h2>

            <p style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(24px, 4vw, 40px)",
              color: "var(--color-text)",
              marginBottom: "clamp(2rem, 5vw, 3rem)",
              display: "flex",
              alignItems: "center",
              gap: "1rem",
            }}>
              <Phone size={28} strokeWidth={1.5} style={{ color: "var(--color-accent)" }} />
              (555) 123-4567
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", marginBottom: "3rem" }}>
              <a
                href="mailto:info@chaseandsons.com"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  fontFamily: "var(--font-body)",
                  fontSize: "var(--font-body-size)",
                  color: "var(--color-muted)",
                  textDecoration: "none",
                  transition: "color 200ms",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-text)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-muted)")}
              >
                <Mail size={18} strokeWidth={1.5} />
                info@chaseandsons.com
              </a>
              <span style={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                fontFamily: "var(--font-body)",
                fontSize: "var(--font-body-size)",
                color: "var(--color-muted)",
              }}>
                <MapPin size={18} strokeWidth={1.5} />
                Serving the Metro Area
              </span>
              <span style={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                fontFamily: "var(--font-body)",
                fontSize: "var(--font-body-size)",
                color: "var(--color-muted)",
              }}>
                <Clock size={18} strokeWidth={1.5} />
                24/7 Emergency — Same-Day Repairs
              </span>
            </div>
          </div>

          <div style={{ background: "var(--color-bg)", padding: "clamp(2rem, 4vw, 3rem)" }}>
            <h3 style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(20px, 3vw, 28px)",
              color: "var(--color-text)",
              marginBottom: "1.5rem",
            }}>
              REQUEST SERVICE
            </h3>

            <form style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div>
                <label htmlFor="name" style={{
                  display: "block",
                  fontFamily: "var(--font-body)",
                  fontSize: "12px",
                  color: "var(--color-muted)",
                  marginBottom: "0.5rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}>Name</label>
                <input
                  type="text"
                  id="name"
                  required
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    background: "var(--color-surface)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "var(--color-text)",
                    fontFamily: "var(--font-body)",
                    fontSize: "14px",
                    outline: "none",
                    transition: "border-color 200ms",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "var(--color-accent)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
                />
              </div>
              <div>
                <label htmlFor="phone" style={{
                  display: "block",
                  fontFamily: "var(--font-body)",
                  fontSize: "12px",
                  color: "var(--color-muted)",
                  marginBottom: "0.5rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}>Phone</label>
                <input
                  type="tel"
                  id="phone"
                  required
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    background: "var(--color-surface)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "var(--color-text)",
                    fontFamily: "var(--font-body)",
                    fontSize: "14px",
                    outline: "none",
                    transition: "border-color 200ms",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "var(--color-accent)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
                />
              </div>
              <div>
                <label htmlFor="service" style={{
                  display: "block",
                  fontFamily: "var(--font-body)",
                  fontSize: "12px",
                  color: "var(--color-muted)",
                  marginBottom: "0.5rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}>Service Needed</label>
                <select
                  id="service"
                  required
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    background: "var(--color-surface)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "var(--color-text)",
                    fontFamily: "var(--font-body)",
                    fontSize: "14px",
                    outline: "none",
                    transition: "border-color 200ms",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "var(--color-accent)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
                >
                  <option value="">Select a service...</option>
                  <option value="emergency">Emergency Repair</option>
                  <option value="drain">Drain Cleaning</option>
                  <option value="water-heater">Water Heater</option>
                  <option value="pipe">Pipe Installation</option>
                  <option value="fixture">Fixture Installation</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" style={{
                  display: "block",
                  fontFamily: "var(--font-body)",
                  fontSize: "12px",
                  color: "var(--color-muted)",
                  marginBottom: "0.5rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}>Message</label>
                <textarea
                  id="message"
                  rows={4}
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    background: "var(--color-surface)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "var(--color-text)",
                    fontFamily: "var(--font-body)",
                    fontSize: "14px",
                    outline: "none",
                    resize: "vertical",
                    transition: "border-color 200ms",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "var(--color-accent)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
                />
              </div>
              <button
                type="submit"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                  fontFamily: "var(--font-body)",
                  fontSize: "13px",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--color-bg)",
                  background: "var(--color-accent)",
                  border: "none",
                  padding: "14px 28px",
                  cursor: "pointer",
                  transition: "opacity 200ms, transform 200ms",
                  marginTop: "0.5rem",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.85"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                Send Request
                <Send size={16} strokeWidth={2} />
              </button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #contact > div > div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}