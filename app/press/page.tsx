"use client";

import Link from "next/link";

const pressItems = [
  {
    num: "01",
    pub: "New York Times",
    type: "Design · Mai 2024",
    title: "What to See in New York During a Month-Long Celebration of Design",
    href: "https://www.friedmanbenda.com/press/what-to-see-in-new-york-during-a-month-long-celebration-of-design-nytimes/",
  },
  {
    num: "02",
    pub: "Architectural Digest",
    type: "Design · Septembre 2023",
    title: "Forge Ahead: Burkinabe artist Hamed Ouattara upcycles an unlikely material",
    href: "https://www.friedmanbenda.com/press/forge-ahead-burkinabe-artist-hamed-ouattara-upcycles-an-unlikely-material-to-spotlight-vernacular-traditions-ad/",
  },
  {
    num: "03",
    pub: "New York Times",
    type: "Design · Mars 2023",
    title: "9 Furniture Designers From Across the African Diaspora",
    href: "https://www.friedmanbenda.com/press/9-furniture-designers-from-across-the-african-diaspora-nytimes/",
  },
  {
    num: "04",
    pub: "Design Milk",
    type: "Design · Septembre 2023",
    title: "Hamed Ouattara's Bolibana Reimagines Disposability + Possibility",
    href: "https://www.friedmanbenda.com/press/hamed-ouattaras-bolibana-reimagines-disposability-possibility-designmilk/",
  },
  {
    num: "05",
    pub: "Galerie Magazine",
    type: "Art & Design · Juin 2023",
    title: "Featured by Lee F. Mindel, FAIA",
    href: "https://www.friedmanbenda.com/collaborations/hamed-ouattara/",
  },
  {
    num: "06",
    pub: "ArtDaily",
    type: "Art & Design · 2023",
    title: "Multidisciplinary artist Hamed Ouattara now on view at Friedman Benda",
    href: "https://artdaily.com/news/162250/Multidisciplinary-artist-Hamed-Ouattara-now-on-view-at-Friedman-Benda",
  },
  {
    num: "07",
    pub: "StirPad",
    type: "Design · Août 2023",
    title: "Hamed Ouattara to represent the unusual end of a journey with Bolibana",
    href: "https://www.friedmanbenda.com/press/hamed-ouattara-to-represent-the-unusual-end-of-a-journey-with-bolibana-collection/",
  },
  {
    num: "08",
    pub: "Foreign Agent",
    type: "Design · 2021",
    title: "Hamed Ouattara — News & Press",
    href: "https://www.foreignagent.ch/artists/35-hamed-ouattara/press/",
  },
];

export default function PressPage() {
  return (
    <>
      <div style={{ height: 72 }} />

      {/* PAGE TITLE */}
      <header
        className="px-[60px] pb-8 border-b max-md:px-8 max-sm:px-5"
        style={{ background: "#000000", borderColor: "rgba(255,255,255,.12)" }}
      >
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(80px, 14vw, 220px)",
            fontWeight: 300,
            letterSpacing: ".02em",
            textTransform: "uppercase",
            lineHeight: 0.87,
            color: "#ffffff",
          }}
        >
          Press
        </h1>
      </header>

      {/* PRESS GRID */}
      <main style={{ background: "#000000" }}>
        <div className="px-[60px] max-md:px-8 max-sm:px-5">
          <div
            className="grid grid-cols-1 md:grid-cols-2"
            style={{ borderLeft: "1px solid rgba(255,255,255,.12)" }}
          >
            {pressItems.map(({ num, pub, type, title, href }) => (
              <a
                key={num}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col transition-colors duration-300 hover:bg-white/[.03]"
                style={{
                  borderRight: "1px solid rgba(255,255,255,.12)",
                  borderBottom: "1px solid rgba(255,255,255,.12)",
                  padding: "48px 48px",
                }}
              >
                <span
                  className="font-sans mb-8"
                  style={{
                    fontSize: 10,
                    letterSpacing: ".16em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,.45)",
                  }}
                >
                  {num}
                </span>

                <h2
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: "clamp(28px, 3.5vw, 52px)",
                    fontWeight: 400,
                    letterSpacing: ".04em",
                    color: "#ffffff",
                    lineHeight: 1,
                    marginBottom: 10,
                  }}
                >
                  {pub}
                </h2>

                <p
                  className="font-sans mb-4"
                  style={{
                    fontSize: 11,
                    letterSpacing: ".1em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,.45)",
                  }}
                >
                  {type}
                </p>

                <p
                  className="font-sans"
                  style={{
                    fontSize: 13,
                    lineHeight: 1.6,
                    color: "rgba(255,255,255,.6)",
                    flexGrow: 1,
                  }}
                >
                  {title}
                </p>

                <div
                  style={{
                    width: 32,
                    height: 1,
                    background: "#B8860B",
                    marginTop: 24,
                  }}
                />
              </a>
            ))}
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer
        className="flex items-center justify-between flex-wrap gap-4 px-[60px] py-10 max-md:px-8 max-sm:px-5"
        style={{
          background: "#000000",
          borderTop: "1px solid rgba(255,255,255,.12)",
        }}
      >
        <p
          className="font-sans text-[11px] tracking-[.06em] uppercase"
          style={{ color: "rgba(255,255,255,.45)" }}
        >
          © 2026 Hamed Ouattara. Tous droits réservés.
        </p>
        <ul className="flex gap-6 list-none">
          {[
            { label: "À propos", href: "/about" },
            { label: "Expositions", href: "/exhibitions" },
            { label: "Contact", href: "/contact" },
          ].map(({ label, href }) => (
            <li key={label}>
              <Link
                href={href}
                className="font-sans text-[11px] tracking-[.06em] uppercase transition-colors hover:text-white"
                style={{ color: "rgba(255,255,255,.45)" }}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </footer>
    </>
  );
}
