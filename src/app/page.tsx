// Atlanta Medical Aesthetics — bespoke cold-outreach homepage
// Handcrafted for Angela Herrington, FNP-C. Not a template.
// Server Component: full semantic HTML in server-render for SEO.
// Animated sections delegate to client components (HeroSection, MotionReveal, Nav).

import { Nav } from "./components/nav";
import { HeroSection } from "./components/hero-section";
import { MotionReveal } from "./components/motion-reveal";

// ── Schema.org JSON-LD ──────────────────────────────────────────────────────
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "@id": "https://atlantamedicalaesthetics.com",
  name: "Atlanta Medical Aesthetics",
  description:
    "Board-certified aesthetic practice led by Angela Herrington, FNP-C. Allergan Top 500 Award winner and Georgia's #1 Jeuveau provider. Botox, dermal fillers, Kybella, Vitamin B12, Retin-A, and body sculpting.",
  url: "https://atlantamedicalaesthetics.com",
  telephone: "+17706535173",
  priceRange: "$$",
  medicalSpecialty: "Aesthetic Medicine",
  currenciesAccepted: "USD",
  paymentAccepted: "Cash, Credit Card",
  employee: {
    "@type": "Person",
    name: "Angela Herrington",
    jobTitle: "Family Nurse Practitioner",
    honorificSuffix: "FNP-C",
    description:
      "Board-certified Family Nurse Practitioner with 14+ years of aesthetic experience. Allergan Top 500 Award winner and #1 Jeuveau provider in Georgia.",
  },
  location: [
    {
      "@type": "Place",
      name: "Atlanta Medical Aesthetics — Midtown",
      address: {
        "@type": "PostalAddress",
        streetAddress: "77 12th St NE, Loft 6",
        addressLocality: "Atlanta",
        addressRegion: "GA",
        postalCode: "30309",
        addressCountry: "US",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 33.7842,
        longitude: -84.3846,
      },
    },
    {
      "@type": "Place",
      name: "Atlanta Medical Aesthetics — Beltline / Inman Park",
      address: {
        "@type": "PostalAddress",
        streetAddress: "659 Auburn Ave NE, Suite 115",
        addressLocality: "Atlanta",
        addressRegion: "GA",
        postalCode: "30312",
        addressCountry: "US",
      },
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Aesthetic Treatments",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: "Botox & Neuromodulators" } },
      { "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: "Dermal Fillers" } },
      { "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: "Lip Enhancement" } },
      { "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: "Jawline & Brow Definition" } },
      { "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: "Kybella" } },
      { "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: "Vitamin B12 Injections" } },
      { "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: "Retin-A / Tretinoin Therapy" } },
      { "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: "Body Sculpting" } },
    ],
  },
};

// ── Credential marquee items ────────────────────────────────────────────────
const marqueeItems = [
  "Allergan Top 500 Award",
  "#1 Jeuveau Provider in Georgia",
  "Board-Certified Family Nurse Practitioner",
  "14+ Years Aesthetic Experience",
  "Midtown & Beltline Locations",
  "Quality Without Compromise",
];

// ── Service list ────────────────────────────────────────────────────────────
const services = [
  { name: "Botox & Neuromodulators", category: "Wrinkle relaxers" },
  { name: "Dermal Fillers", category: "Lips · Jawline · Brows" },
  { name: "Kybella", category: "Double chin reduction" },
  { name: "Vitamin B12 Injections", category: "Energy & wellness" },
  { name: "Retin-A / Tretinoin Therapy", category: "Prescription skincare" },
  { name: "Body Sculpting", category: "Non-surgical contouring" },
];

// ── Utility ─────────────────────────────────────────────────────────────────
const px = "clamp(1.5rem, 5vw, 4rem)";
const maxW = "1200px";

export default function Home() {
  const marqueeString = marqueeItems.map((i) => `${i}  ·  `).join("");
  // Duplicate so the marquee can loop seamlessly
  const marqueeContent = marqueeString + marqueeString;

  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Skip-to-content for a11y — visible on :focus via .skip-link CSS class */}
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* Fixed navigation */}
      <Nav />

      <main id="main-content">
        {/* ─── HERO ──────────────────────────────────────────────────────── */}
        <HeroSection />

        {/* ─── CREDENTIAL MARQUEE ────────────────────────────────────────── */}
        <div
          role="region"
          aria-label="Awards and credentials"
          style={{
            backgroundColor: "var(--forest)",
            overflow: "hidden",
            padding: "1.1rem 0",
            borderTop: "1px solid rgba(255,255,255,0.06)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div className="marquee-track" aria-hidden="true">
            {[...Array(2)].map((_, i) => (
              <span
                key={i}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0,
                  whiteSpace: "nowrap",
                }}
              >
                {marqueeItems.map((item, j) => (
                  <span key={`${i}-${j}`} style={{ display: "inline-flex", alignItems: "center" }}>
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontStyle: "italic",
                        fontWeight: 300,
                        fontSize: "1rem",
                        color: "var(--text-on-dark)",
                        letterSpacing: "0.04em",
                        padding: "0 1.5rem",
                      }}
                    >
                      {item}
                    </span>
                    <span
                      style={{
                        color: "var(--gold)",
                        fontSize: "0.7rem",
                        lineHeight: 1,
                      }}
                    >
                      ◆
                    </span>
                  </span>
                ))}
              </span>
            ))}
          </div>
          {/* Accessible text alternative */}
          <p className="sr-only">
            {marqueeItems.join(" · ")}
          </p>
        </div>

        {/* ─── SERVICES ──────────────────────────────────────────────────── */}
        <section
          id="services"
          aria-labelledby="services-heading"
          style={{
            backgroundColor: "var(--ivory)",
            padding: `7rem ${px}`,
          }}
        >
          <div style={{ maxWidth: maxW, margin: "0 auto" }}>
            <div
              className="section-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "4rem",
                alignItems: "start",
              }}
            >
              {/* Section header */}
              <MotionReveal direction="left">
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.68rem",
                    fontWeight: 600,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: "var(--text-muted)",
                    marginBottom: "1rem",
                  }}
                >
                  Treatments
                </p>
                <h2
                  id="services-heading"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 500,
                    fontSize: "clamp(2rem, 3.5vw, 3.25rem)",
                    color: "var(--forest)",
                    lineHeight: 1.1,
                    letterSpacing: "-0.02em",
                    marginBottom: "1.25rem",
                  }}
                >
                  Every treatment,
                  <br />
                  personally performed
                  <br />
                  by Angela.
                </h2>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.95rem",
                    color: "var(--text-muted)",
                    lineHeight: 1.7,
                    maxWidth: "28rem",
                  }}
                >
                  No rotating staff. No surprise injectors. When you book with Angela,
                  you get Angela — a board-certified FNP-C who has spent 14 years
                  refining her technique, not delegating it.
                </p>
              </MotionReveal>

              {/* Service list */}
              <MotionReveal direction="right" delay={0.15}>
                <nav aria-label="Services list">
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {services.map(({ name, category }, i) => (
                      <li key={name}>
                        <MotionReveal delay={i * 0.07} direction="none">
                          <a
                            href="#contact"
                            className="service-row"
                            style={{ display: "flex", textDecoration: "none" }}
                          >
                            <span style={{ flex: 1 }}>
                              <span
                                style={{
                                  fontFamily: "var(--font-display)",
                                  fontWeight: 500,
                                  fontSize: "1.45rem",
                                  color: "var(--forest)",
                                  display: "block",
                                  lineHeight: 1.2,
                                }}
                              >
                                {name}
                              </span>
                              <span
                                style={{
                                  fontFamily: "var(--font-body)",
                                  fontSize: "0.72rem",
                                  color: "var(--text-muted)",
                                  letterSpacing: "0.06em",
                                  textTransform: "uppercase",
                                  fontWeight: 400,
                                }}
                              >
                                {category}
                              </span>
                            </span>
                            <span
                              className="service-arrow"
                              aria-hidden="true"
                              style={{
                                fontFamily: "var(--font-body)",
                                fontSize: "1rem",
                              }}
                            >
                              →
                            </span>
                          </a>
                        </MotionReveal>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div style={{ marginTop: "2.5rem" }}>
                  <a
                    href="https://atlantamedicalaestheticsllc.phorest.me"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.76rem",
                      fontWeight: 600,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "var(--gold)",
                      textDecoration: "none",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    Schedule a consultation <span aria-hidden="true">→</span>
                  </a>
                </div>
              </MotionReveal>
            </div>
          </div>
        </section>

        {/* ─── ABOUT ANGELA ──────────────────────────────────────────────── */}
        <section
          id="about"
          aria-labelledby="about-heading"
          style={{
            backgroundColor: "var(--parchment)",
            padding: `7rem ${px}`,
          }}
        >
          <div style={{ maxWidth: maxW, margin: "0 auto" }}>
            <div
              className="section-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "5rem",
                alignItems: "start",
              }}
            >
              {/* Story */}
              <MotionReveal direction="left">
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.68rem",
                    fontWeight: 600,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: "var(--text-muted)",
                    marginBottom: "1rem",
                  }}
                >
                  About the practice
                </p>
                <h2
                  id="about-heading"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 500,
                    fontSize: "clamp(1.8rem, 3vw, 2.75rem)",
                    color: "var(--forest)",
                    lineHeight: 1.15,
                    letterSpacing: "-0.015em",
                    marginBottom: "1.75rem",
                  }}
                >
                  Precision and warmth are not opposites.
                </h2>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1.2rem",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.95rem",
                    color: "var(--fg)",
                    lineHeight: 1.75,
                  }}
                >
                  <p>
                    Angela Herrington spent years in clinical medicine before she narrowed
                    her focus to aesthetics — and that background shows. She brings a
                    practitioner&apos;s eye to every consultation: reading facial anatomy,
                    understanding how tissue behaves, and setting honest expectations
                    before anyone picks up a syringe.
                  </p>
                  <p>
                    The result is a practice that feels different from most Atlanta
                    injectors. There&apos;s no overselling. There&apos;s no pressure.
                    What you get is a straight assessment, a clear treatment plan, and
                    work executed by the person who made the plan — not passed off to
                    a junior.
                  </p>
                  <p>
                    Atlanta Medical Aesthetics operates across two locations in the
                    city: Midtown and Beltline / Inman Park. Booking is online. If
                    you have questions first, call or text directly.
                  </p>
                </div>

                <div style={{ marginTop: "2.5rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                  <a
                    href="https://atlantamedicalaestheticsllc.phorest.me"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.76rem",
                      fontWeight: 600,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "var(--ivory)",
                      backgroundColor: "var(--forest)",
                      padding: "0.8rem 1.75rem",
                      textDecoration: "none",
                    }}
                  >
                    Book Online
                  </a>
                  <a
                    href="tel:+17706535173"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.76rem",
                      fontWeight: 400,
                      letterSpacing: "0.06em",
                      color: "var(--text-muted)",
                      padding: "0.8rem 0",
                      textDecoration: "none",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.4rem",
                    }}
                  >
                    or call (770) 653-5173
                  </a>
                </div>
              </MotionReveal>

              {/* Credential card */}
              <MotionReveal direction="right" delay={0.2}>
                <div
                  style={{
                    backgroundColor: "var(--forest)",
                    padding: "3rem 2.5rem",
                    position: "relative",
                    overflow: "hidden",
                  }}
                  role="complementary"
                  aria-label="Angela Herrington credentials"
                >
                  {/* Subtle botanical in card corner */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "-20px",
                      right: "-20px",
                      width: "160px",
                      height: "160px",
                      opacity: 0.06,
                      pointerEvents: "none",
                    }}
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 160 160" fill="none">
                      <ellipse cx="80" cy="80" rx="60" ry="70" stroke="#F8F5F0" strokeWidth="0.8" />
                      <ellipse cx="80" cy="80" rx="40" ry="50" stroke="#F8F5F0" strokeWidth="0.6" />
                      <ellipse cx="80" cy="80" rx="20" ry="28" stroke="#F8F5F0" strokeWidth="0.5" />
                      <line x1="80" y1="10" x2="80" y2="150" stroke="#F8F5F0" strokeWidth="0.4" />
                      <line x1="20" y1="80" x2="140" y2="80" stroke="#F8F5F0" strokeWidth="0.4" />
                    </svg>
                  </div>

                  {/* Card content */}
                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.6rem",
                      fontWeight: 600,
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
                      color: "var(--gold)",
                      marginBottom: "1.25rem",
                    }}
                  >
                    Board-Certified Practitioner
                  </p>

                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 400,
                      fontSize: "2.1rem",
                      color: "var(--text-on-dark)",
                      lineHeight: 1.1,
                      letterSpacing: "-0.01em",
                      marginBottom: "0.4rem",
                    }}
                  >
                    Angela Herrington,
                    <br />
                    <span style={{ fontStyle: "italic", fontWeight: 300 }}>FNP-C</span>
                  </h3>

                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.78rem",
                      color: "rgba(240,237,229,0.6)",
                      marginBottom: "2rem",
                      letterSpacing: "0.04em",
                    }}
                  >
                    Family Nurse Practitioner
                  </p>

                  {/* Gold rule */}
                  <div
                    style={{
                      height: "1px",
                      backgroundColor: "var(--gold)",
                      opacity: 0.4,
                      marginBottom: "2rem",
                    }}
                    aria-hidden="true"
                  />

                  {/* Awards */}
                  <ul
                    style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "1.1rem" }}
                  >
                    {[
                      { label: "Allergan Top 500 Award", sublabel: "National recognition for provider excellence" },
                      { label: "#1 Jeuveau Provider", sublabel: "In the state of Georgia" },
                      { label: "14+ Years Experience", sublabel: "Dedicated aesthetic practice" },
                    ].map(({ label, sublabel }) => (
                      <li key={label} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                        <span
                          style={{ color: "var(--gold)", fontSize: "0.55rem", marginTop: "0.4rem", flexShrink: 0 }}
                          aria-hidden="true"
                        >
                          ◆
                        </span>
                        <div>
                          <div
                            style={{
                              fontFamily: "var(--font-body)",
                              fontWeight: 600,
                              fontSize: "0.82rem",
                              color: "var(--text-on-dark)",
                              letterSpacing: "0.03em",
                            }}
                          >
                            {label}
                          </div>
                          <div
                            style={{
                              fontFamily: "var(--font-body)",
                              fontSize: "0.7rem",
                              color: "rgba(240,237,229,0.55)",
                              lineHeight: 1.4,
                            }}
                          >
                            {sublabel}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </MotionReveal>
            </div>
          </div>
        </section>

        {/* ─── LOCATIONS ─────────────────────────────────────────────────── */}
        <section
          id="contact"
          aria-labelledby="locations-heading"
          style={{
            backgroundColor: "var(--ivory)",
            padding: `7rem ${px}`,
          }}
        >
          <div style={{ maxWidth: maxW, margin: "0 auto" }}>
            <MotionReveal>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.68rem",
                  fontWeight: 600,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                  marginBottom: "1rem",
                }}
              >
                Locations
              </p>
              <h2
                id="locations-heading"
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 500,
                  fontSize: "clamp(2rem, 3.5vw, 3rem)",
                  color: "var(--forest)",
                  lineHeight: 1.1,
                  letterSpacing: "-0.02em",
                  marginBottom: "3.5rem",
                }}
              >
                Two locations in Atlanta.
              </h2>
            </MotionReveal>

            <div
              className="section-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "3rem",
              }}
            >
              {[
                {
                  name: "Midtown",
                  address: ["77 12th St NE, Loft 6", "Atlanta, GA 30309"],
                  maps: "https://maps.google.com/?q=77+12th+St+NE+Loft+6+Atlanta+GA+30309",
                },
                {
                  name: "Beltline / Inman Park",
                  address: ["659 Auburn Ave NE, Suite 115", "Atlanta, GA 30312"],
                  maps: "https://maps.google.com/?q=659+Auburn+Ave+NE+Suite+115+Atlanta+GA+30312",
                },
              ].map(({ name, address, maps }, i) => (
                <MotionReveal key={name} delay={i * 0.12} direction={i === 0 ? "left" : "right"}>
                  <article
                    style={{
                      borderTop: "2px solid var(--gold)",
                      paddingTop: "2rem",
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 500,
                        fontSize: "1.6rem",
                        color: "var(--forest)",
                        marginBottom: "1rem",
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {name}
                    </h3>
                    <address
                      style={{
                        fontFamily: "var(--font-body)",
                        fontStyle: "normal",
                        fontSize: "0.9rem",
                        color: "var(--text-muted)",
                        lineHeight: 1.7,
                        marginBottom: "1.5rem",
                      }}
                    >
                      {address.map((line) => (
                        <span key={line} style={{ display: "block" }}>
                          {line}
                        </span>
                      ))}
                    </address>
                    <a
                      href={maps}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.73rem",
                        fontWeight: 600,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "var(--forest-mid)",
                        textDecoration: "none",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        borderBottom: "1px solid var(--border-gold)",
                        paddingBottom: "0.2rem",
                      }}
                    >
                      Get Directions <span aria-hidden="true">↗</span>
                    </a>
                  </article>
                </MotionReveal>
              ))}
            </div>

            {/* Phone note */}
            <MotionReveal delay={0.3}>
              <div
                style={{
                  marginTop: "3.5rem",
                  paddingTop: "2.5rem",
                  borderTop: "1px solid var(--border-subtle)",
                  display: "flex",
                  gap: "2rem",
                  flexWrap: "wrap",
                  alignItems: "center",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.85rem",
                    color: "var(--text-muted)",
                  }}
                >
                  Call or text:{" "}
                  <a
                    href="tel:+17706535173"
                    style={{
                      color: "var(--forest)",
                      fontWeight: 600,
                      textDecoration: "none",
                      letterSpacing: "0.03em",
                    }}
                  >
                    (770) 653-5173
                  </a>
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.85rem",
                    color: "var(--text-muted)",
                  }}
                >
                  Book online:{" "}
                  <a
                    href="https://atlantamedicalaestheticsllc.phorest.me"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: "var(--forest)",
                      fontWeight: 500,
                      textDecoration: "underline",
                      textUnderlineOffset: "3px",
                    }}
                  >
                    atlantamedicalaesthetics&shy;llc.phorest.me
                  </a>
                </p>
              </div>
            </MotionReveal>
          </div>
        </section>

        {/* ─── BOOKING CTA ───────────────────────────────────────────────── */}
        <section
          aria-label="Book a consultation"
          style={{
            backgroundColor: "var(--forest)",
            padding: `6rem ${px}`,
          }}
        >
          <div
            className="cta-grid"
            style={{
              maxWidth: maxW,
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "1fr auto",
              gap: "4rem",
              alignItems: "center",
            }}
          >
            <MotionReveal direction="left">
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.68rem",
                  fontWeight: 600,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "rgba(196,169,125,0.7)",
                  marginBottom: "1rem",
                }}
              >
                Ready to begin
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontStyle: "italic",
                  fontWeight: 300,
                  fontSize: "clamp(2.2rem, 4vw, 3.75rem)",
                  color: "var(--text-on-dark)",
                  lineHeight: 1.1,
                  letterSpacing: "-0.01em",
                  marginBottom: "1.25rem",
                }}
              >
                Your consultation starts
                <br />
                with a single click.
              </h2>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.95rem",
                  color: "rgba(240,237,229,0.65)",
                  lineHeight: 1.7,
                  maxWidth: "34rem",
                }}
              >
                Book at a time that works for you. No phone tag, no waiting.
                Angela personally reviews every appointment before confirming.
              </p>
            </MotionReveal>

            <MotionReveal direction="right" delay={0.15}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem", alignItems: "flex-start" }}>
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
                    color: "var(--forest)",
                    backgroundColor: "var(--gold)",
                    padding: "1rem 2.25rem",
                    border: "1px solid var(--gold)",
                    textDecoration: "none",
                    display: "inline-block",
                    whiteSpace: "nowrap",
                    transition: "background-color 0.2s",
                  }}
                >
                  Book a Consultation
                </a>
                <a
                  href="tel:+17706535173"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.78rem",
                    fontWeight: 400,
                    letterSpacing: "0.08em",
                    color: "rgba(240,237,229,0.55)",
                    textDecoration: "none",
                    display: "inline-block",
                    paddingLeft: "0.25rem",
                    transition: "color 0.2s",
                  }}
                >
                  or call (770) 653-5173
                </a>
              </div>
            </MotionReveal>
          </div>
        </section>

        {/* ─── FOOTER ────────────────────────────────────────────────────── */}
        <footer
          role="contentinfo"
          style={{
            backgroundColor: "#151F1A",
            padding: `3rem ${px}`,
            borderTop: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          <div
            className="footer-grid"
            style={{
              maxWidth: maxW,
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: "2rem",
              alignItems: "start",
            }}
          >
            {/* Brand */}
            <div>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.68rem",
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "var(--text-on-dark)",
                  marginBottom: "0.5rem",
                }}
              >
                Atlanta Medical Aesthetics
              </p>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.75rem",
                  color: "rgba(240,237,229,0.4)",
                  lineHeight: 1.6,
                }}
              >
                Angela Herrington, FNP-C
                <br />
                Board-Certified Family Nurse Practitioner
              </p>
            </div>

            {/* Locations */}
            <div>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.62rem",
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "rgba(196,169,125,0.7)",
                  marginBottom: "0.75rem",
                }}
              >
                Locations
              </p>
              <address
                style={{
                  fontFamily: "var(--font-body)",
                  fontStyle: "normal",
                  fontSize: "0.75rem",
                  color: "rgba(240,237,229,0.45)",
                  lineHeight: 1.8,
                }}
              >
                77 12th St NE, Loft 6, Atlanta GA 30309
                <br />
                659 Auburn Ave NE, Suite 115, Atlanta GA 30312
              </address>
            </div>

            {/* Contact */}
            <div>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.62rem",
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "rgba(196,169,125,0.7)",
                  marginBottom: "0.75rem",
                }}
              >
                Contact
              </p>
              <div
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.75rem",
                  color: "rgba(240,237,229,0.45)",
                  lineHeight: 1.8,
                }}
              >
                <a
                  href="tel:+17706535173"
                  style={{ color: "inherit", textDecoration: "none", display: "block" }}
                >
                  (770) 653-5173
                </a>
                <a
                  href="https://atlantamedicalaestheticsllc.phorest.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "inherit", textDecoration: "none", display: "block" }}
                >
                  Book Online ↗
                </a>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div
            style={{
              maxWidth: maxW,
              margin: "2.5rem auto 0",
              paddingTop: "1.5rem",
              borderTop: "1px solid rgba(255,255,255,0.06)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "1rem",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.68rem",
                color: "rgba(240,237,229,0.25)",
                letterSpacing: "0.04em",
              }}
            >
              © 2026 Atlanta Medical Aesthetics LLC. All rights reserved.
            </p>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.68rem",
                color: "rgba(240,237,229,0.15)",
                letterSpacing: "0.04em",
              }}
            >
              Site by Autonomous Web Studio
            </p>
          </div>
        </footer>
      </main>
    </>
  );
}
