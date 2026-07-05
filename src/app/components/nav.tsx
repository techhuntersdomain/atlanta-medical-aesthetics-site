"use client";

import { useEffect, useState } from "react";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        height: "72px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 clamp(1.5rem, 5vw, 4rem)",
        transition: "background-color 0.4s ease, border-color 0.4s ease",
        backgroundColor: scrolled ? "var(--ivory)" : "transparent",
        borderBottom: scrolled
          ? "1px solid var(--border-subtle)"
          : "1px solid transparent",
      }}
    >
      {/* Logo */}
      <a
        href="/"
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "0.7rem",
          fontWeight: 600,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: scrolled ? "var(--forest)" : "var(--forest)",
          textDecoration: "none",
        }}
      >
        Atlanta Medical Aesthetics
      </a>

      {/* Nav actions */}
      <nav
        style={{ display: "flex", alignItems: "center", gap: "2rem" }}
        aria-label="Site navigation"
      >
        <a
          href="#services"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.75rem",
            fontWeight: 500,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--forest-mid)",
            textDecoration: "none",
          }}
        >
          Services
        </a>
        <a
          href="#about"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.75rem",
            fontWeight: 500,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--forest-mid)",
            textDecoration: "none",
          }}
        >
          About
        </a>
        <a
          href="https://atlantamedicalaestheticsllc.phorest.me"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.75rem",
            fontWeight: 500,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--ivory)",
            backgroundColor: "var(--forest)",
            padding: "0.55rem 1.25rem",
            border: "1px solid var(--forest)",
            transition: "background-color 0.2s, color 0.2s",
            textDecoration: "none",
            display: "inline-block",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
            (e.currentTarget as HTMLElement).style.color = "var(--forest)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.backgroundColor = "var(--forest)";
            (e.currentTarget as HTMLElement).style.color = "var(--ivory)";
          }}
        >
          Book Now
        </a>
      </nav>
    </header>
  );
}
