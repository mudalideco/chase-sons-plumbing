"use client";
import { Phone, Mail, MapPin, ArrowRight, Clock } from "lucide-react";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="footer"
      style={{
        padding: "clamp(4rem, 10vw, 8rem) 0 clamp(2rem, 5vw, 4rem)",
        background: "var(--color-bg)",
      }}
    >
      <div style={{ maxWidth: "clamp(90%, 1400px, 90%)", margin: "0 auto", padding: "0 clamp(1.5rem, 5vw, 5rem)" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr",
          gap: "clamp(3rem, 8vw, 6rem)",
          marginBottom: "clamp(4rem, 8vw, 6rem)",
        }}>
          <div>
            <span style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(48px, 10vw, 96px)",
              color: "var(--color-text)",
              letterSpacing: "-0.02em",
              display: "block",
              lineHeight: 1,
              marginBottom: "1.5rem",
            }}>
              CHASE &amp; SONS
            </span>
            <p style={{
              fontFamily: "var(--font-body)",
              fontSize: "var(--font-body-size)",
              color: "var(--color-muted)",
              maxWidth: "30ch",
              lineHeight: 1.7,
            }}>
             -master plumbers with 40+ years experience. We fix it right the first time — guaranteed.
            </p>
          </div>

          <div>
            <h4 style={{
              fontFamily: "var(--font-body)",
              fontSize: "11px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--color-accent)",
              marginBottom: "1.5rem",
            }}>
              Contact
            </h4>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "1rem" }}>
              <li>
                <a href="tel:+15551234567" style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontFamily: "var(--font-body)",
                  fontSize: "var(--font-body-size)",
                  color: "var(--color-text)",
                  textDecoration: "none",
                  transition: "color 200ms",
                }}>
                  <Phone size={16} strokeWidth={1.5} style={{ color: "var(--color-accent)" }} />
                  (555) 123-4567
                </a>
              </li>
              <li>
                <a href="mailto:info@chaseandsons.com" style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontFamily: "var(--font-body)",
                  fontSize: "var(--font-body-size)",
                  color: "var(--color-text)",
                  textDecoration: "none",
                  transition: "color 200ms",
                }}>
                  <Mail size={16} strokeWidth={1.5} style={{ color: "var(--color-accent)" }} />
                  info@chaseandsons.com
                </a>
              </li>
              <li>
                <span style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontFamily: "var(--font-body)",
                  fontSize: "var(--font-body-size)",
                  color: "var(--color-muted)",
                }}>
                  <Clock size={16} strokeWidth={1.5} style={{ color: "var(--color-accent)" }} />
                  24/7 Emergency Service
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 style={{
              fontFamily: "var(--font-body)",
              fontSize: "11px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--color-accent)",
              marginBottom: "1.5rem",
            }}>
              Follow Us
            </h4>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", gap: "1rem" }}>
              <li>
                <a href="https://facebook.com" aria-label="Follow us on Facebook" target="_blank" rel="noopener noreferrer" style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "44px",
                  height: "44px",
                  background: "var(--color-surface)",
                  color: "var(--color-muted)",
                  transition: "color 200ms, transform 200ms",
                }}>
                  <FaFacebook size={20} />
                </a>
              </li>
              <li>
                <a href="https://instagram.com" aria-label="Follow us on Instagram" target="_blank" rel="noopener noreferrer" style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "44px",
                  height: "44px",
                  background: "var(--color-surface)",
                  color: "var(--color-muted)",
                  transition: "color 200ms, transform 200ms",
                }}>
                  <FaInstagram size={20} />
                </a>
              </li>
              <li>
                <a href="https://wa.me/15551234567" aria-label="Message us on WhatsApp" target="_blank" rel="noopener noreferrer" style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "44px",
                  height: "44px",
                  background: "var(--color-surface)",
                  color: "var(--color-muted)",
                  transition: "color 200ms, transform 200ms",
                }}>
                  <FaWhatsapp size={20} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          paddingTop: "2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
        }}>
          <p style={{
            fontFamily: "var(--font-body)",
            fontSize: "12px",
            color: "var(--color-muted)",
          }}>
            &copy; {currentYear} Chase & Sons Plumbing. All rights reserved.
          </p>
          <a href="https://haclab.net" style={{
            fontFamily: "var(--font-body)",
            fontSize: "12px",
            color: "var(--color-muted)",
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            transition: "color 200ms",
          }}>
            Built by Haclab
            <ArrowRight size={12} strokeWidth={1.5} />
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #footer > div > div:first-of-type {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
        }
      `}</style>
    </footer>
  );
}