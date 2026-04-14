"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Menu, X, ChevronRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Why Us", href: "#why-us" },
  { label: "Areas", href: "#areas" },
  { label: "Contact", href: "#contact" },
];

const CTA = { label: "Call Now", href: "#contact" };

export default function Nav({ brandName }: { brandName: string }) {
  const navRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 80);
      if (navRef.current) {
        gsap.to(navRef.current, {
          y: y > lastY.current && y > 200 ? -80 : 0,
          duration: 0.3,
          ease: "power2.out",
        });
      }
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!drawerRef.current) return;
    if (open) {
      document.body.style.overflow = "hidden";
      gsap.fromTo(
        drawerRef.current.querySelectorAll(".drawer-link"),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.07, duration: 0.4, ease: "power2.out", delay: 0.1 }
      );
    } else {
      document.body.style.overflow = "";
    }
  }, [open]);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <>
      <nav
        ref={navRef}
        id="nav"
        role="navigation"
        aria-label="Main navigation"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 clamp(1.5rem, 4vw, 3rem)",
          height: "64px",
          background: scrolled ? "var(--color-surface)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
          transition: "background 300ms, backdrop-filter 300ms, border-bottom 300ms",
        }}
      >
        <a
          href="/"
          aria-label={`${brandName} — home`}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(18px, 2vw, 24px)",
            color: "var(--color-text)",
            textDecoration: "none",
            letterSpacing: "-0.02em",
          }}
        >
          {brandName}
        </a>

        <ul
          role="list"
          style={{
            display: "flex",
            gap: "2.5rem",
            listStyle: "none",
            margin: 0,
            padding: 0,
          }}
          className="nav-desktop-links"
        >
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "12px",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--color-muted)",
                  textDecoration: "none",
                  transition: "color 200ms",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-text)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-muted)")}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={CTA.href}
          onClick={(e) => { e.preventDefault(); scrollTo(CTA.href); }}
          className="nav-cta-desktop"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            fontFamily: "var(--font-body)",
            fontSize: "12px",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--color-bg)",
            background: "var(--color-accent)",
            border: "none",
            padding: "10px 20px",
            cursor: "pointer",
            textDecoration: "none",
            transition: "opacity 200ms",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        >
          {CTA.label}
          <ChevronRight size={14} strokeWidth={2} />
        </a>

        <button
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-drawer"
          onClick={() => setOpen(!open)}
          className="nav-hamburger"
          style={{
            background: "none",
            border: "none",
            color: "var(--color-text)",
            cursor: "pointer",
            padding: "8px",
            display: "none",
          }}
        >
          {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99,
            background: "var(--color-bg)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "clamp(2rem, 8vw, 6rem)",
          }}
        >
          <nav aria-label="Mobile navigation">
            <ul role="list" style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {NAV_LINKS.map((link) => (
                <li key={link.href} className="drawer-link" style={{ marginBottom: "2rem" }}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(36px, 8vw, 64px)",
                      color: "var(--color-text)",
                      textDecoration: "none",
                      letterSpacing: "-0.02em",
                      display: "block",
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="drawer-link" style={{ marginTop: "3rem" }}>
                <a
                  href={CTA.href}
                  onClick={(e) => { e.preventDefault(); scrollTo(CTA.href); }}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    fontFamily: "var(--font-body)",
                    fontSize: "13px",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--color-bg)",
                    background: "var(--color-accent)",
                    padding: "14px 28px",
                    textDecoration: "none",
                  }}
                >
                  {CTA.label}
                  <ChevronRight size={16} strokeWidth={2} />
                </a>
              </li>
            </ul>
          </nav>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop-links { display: none !important; }
          .nav-cta-desktop { display: none !important; }
          .nav-hamburger { display: block !important; }
        }
      `}</style>
    </>
  );
}