"use client";

import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

function MagnoliaBloom() {
  return (
    <svg
      viewBox="0 0 320 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{
        position: "absolute",
        top: "-20px",
        right: "-30px",
        width: "min(380px, 45vw)",
        height: "auto",
        opacity: 0.065,
        pointerEvents: "none",
      }}
    >
      {/* Magnolia bloom — 6 petals + stamens, botanical illustration style */}
      {/* Center */}
      <ellipse cx="160" cy="200" rx="18" ry="22" stroke="#2C4636" strokeWidth="0.8" />
      {/* Stamen lines */}
      <line x1="160" y1="185" x2="160" y2="170" stroke="#2C4636" strokeWidth="0.5" />
      <line x1="155" y1="186" x2="148" y2="172" stroke="#2C4636" strokeWidth="0.5" />
      <line x1="165" y1="186" x2="172" y2="172" stroke="#2C4636" strokeWidth="0.5" />
      <line x1="151" y1="190" x2="137" y2="180" stroke="#2C4636" strokeWidth="0.5" />
      <line x1="169" y1="190" x2="183" y2="180" stroke="#2C4636" strokeWidth="0.5" />
      {/* Petal 1 — top */}
      <path
        d="M160 178 C 148 148, 140 105, 160 72 C 180 105, 172 148, 160 178Z"
        stroke="#2C4636"
        strokeWidth="0.9"
        fill="none"
      />
      {/* Petal 2 — top right */}
      <path
        d="M172 189 C 200 168, 236 140, 260 122 C 252 152, 224 172, 194 200Z"
        stroke="#2C4636"
        strokeWidth="0.9"
        fill="none"
      />
      {/* Petal 3 — bottom right */}
      <path
        d="M168 212 C 196 222, 234 240, 248 268 C 220 264, 188 244, 166 222Z"
        stroke="#2C4636"
        strokeWidth="0.9"
        fill="none"
      />
      {/* Petal 4 — bottom */}
      <path
        d="M160 222 C 148 250, 140 292, 160 326 C 180 292, 172 250, 160 222Z"
        stroke="#2C4636"
        strokeWidth="0.9"
        fill="none"
      />
      {/* Petal 5 — bottom left */}
      <path
        d="M152 212 C 124 222, 86 240, 72 268 C 100 264, 132 244, 154 222Z"
        stroke="#2C4636"
        strokeWidth="0.9"
        fill="none"
      />
      {/* Petal 6 — top left */}
      <path
        d="M148 189 C 120 168, 84 140, 60 122 C 68 152, 96 172, 126 200Z"
        stroke="#2C4636"
        strokeWidth="0.9"
        fill="none"
      />
      {/* Leaf 1 */}
      <path
        d="M248 268 C 270 290, 290 330, 280 370 C 260 348, 248 308, 248 268Z"
        stroke="#2C4636"
        strokeWidth="0.7"
        fill="none"
      />
      <path
        d="M248 268 C 264 296, 272 332, 280 370"
        stroke="#2C4636"
        strokeWidth="0.4"
        fill="none"
      />
      {/* Leaf 2 */}
      <path
        d="M72 268 C 50 290, 30 330, 40 370 C 60 348, 72 308, 72 268Z"
        stroke="#2C4636"
        strokeWidth="0.7"
        fill="none"
      />
      <path
        d="M72 268 C 56 296, 48 332, 40 370"
        stroke="#2C4636"
        strokeWidth="0.4"
        fill="none"
      />
      {/* Stem */}
      <path
        d="M160 326 C 160 355, 158 380, 160 410"
        stroke="#2C4636"
        strokeWidth="0.8"
        fill="none"
      />
    </svg>
  );
}

export function HeroSection() {
  return (
    <section
      className="hero-grain"
      style={{
        minHeight: "100svh",
        backgroundColor: "var(--ivory)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "100px clamp(1.5rem, 5vw, 4rem) 4rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Botanical watermark — top right */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <MagnoliaBloom />
      </div>

      {/* Content grid */}
      <div
        className="hero-grid"
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "1200px",
          margin: "0 auto",
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr auto 280px",
          gap: "0 2.5rem",
          alignItems: "start",
        }}
      >
        {/* Left: main headline content */}
        <div>
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.1 }}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.7rem",
              fontWeight: 600,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--text-muted)",
              marginBottom: "1.25rem",
            }}
          >
            Angela Herrington, FNP-C
          </motion.p>

          {/* H1 — large Cormorant display */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.25 }}
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 500,
              fontSize: "clamp(3rem, 6.5vw, 6.25rem)",
              color: "var(--forest)",
              lineHeight: 1.02,
              letterSpacing: "-0.02em",
              marginBottom: "1.5rem",
            }}
          >
            Atlanta Medical
            <br />
            Aesthetics.
          </motion.h1>

          {/* Gold rule */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease, delay: 0.5 }}
            style={{
              height: "1px",
              backgroundColor: "var(--gold)",
              width: "60%",
              transformOrigin: "left",
              marginBottom: "1.5rem",
            }}
          />

          {/* Tagline — Cormorant italic */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.65 }}
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontWeight: 300,
              fontSize: "clamp(1.4rem, 2.5vw, 2.1rem)",
              color: "var(--forest-mid)",
              marginBottom: "2.5rem",
              letterSpacing: "0.01em",
            }}
          >
            Quality Without Compromise.
          </motion.p>

          {/* CTA row */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.82 }}
            style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2rem" }}
          >
            <a
              href="https://atlantamedicalaestheticsllc.phorest.me"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.78rem",
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--ivory)",
                backgroundColor: "var(--forest)",
                padding: "0.85rem 2rem",
                display: "inline-block",
                transition: "background-color 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = "var(--forest-mid)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = "var(--forest)";
              }}
            >
              Book a Consultation
            </a>
            <a
              href="#services"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.78rem",
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--forest)",
                border: "1px solid var(--forest)",
                padding: "0.85rem 2rem",
                display: "inline-block",
                transition: "background-color 0.2s, color 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = "var(--forest)";
                (e.currentTarget as HTMLElement).style.color = "var(--ivory)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
                (e.currentTarget as HTMLElement).style.color = "var(--forest)";
              }}
            >
              Our Treatments
            </a>
          </motion.div>

          {/* Location note */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.75rem",
              color: "var(--text-muted)",
              letterSpacing: "0.06em",
            }}
          >
            Two locations — Midtown Atlanta &amp; Beltline / Inman Park
          </motion.p>
        </div>

        {/* Center: gold vertical rule (signature element) */}
        <motion.div
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 1, ease, delay: 0.4 }}
          className="gold-rule-v hero-rule"
          style={{ height: "340px", alignSelf: "center", transformOrigin: "top" }}
          aria-hidden="true"
        />

        {/* Right: credential stats */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.7 }}
          className="hero-stats"
          style={{
            alignSelf: "center",
            display: "flex",
            flexDirection: "column",
            gap: "2.5rem",
          }}
        >
          {[
            { stat: "14+", label: "Years aesthetic experience" },
            { stat: "#1", label: "Jeuveau provider in Georgia" },
            { stat: "Top 500", label: "Allergan award recipient" },
          ].map(({ stat, label }) => (
            <div key={stat}>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 400,
                  fontSize: "clamp(2rem, 3.5vw, 3rem)",
                  color: "var(--forest)",
                  lineHeight: 1,
                  letterSpacing: "-0.02em",
                  marginBottom: "0.35rem",
                }}
              >
                {stat}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.72rem",
                  color: "var(--text-muted)",
                  letterSpacing: "0.06em",
                  lineHeight: 1.4,
                  textTransform: "uppercase",
                  fontWeight: 400,
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
        }}
        aria-hidden="true"
      >
        <div
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.6rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "var(--text-muted)",
          }}
        >
          Scroll
        </div>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: "1px",
            height: "32px",
            backgroundColor: "var(--gold)",
          }}
        />
      </motion.div>
    </section>
  );
}
