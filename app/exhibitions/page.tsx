"use client";

import Link from "next/link";

const exhibitions = [
  {
    year: "2026",
    location: "Abidjan, Côte d'Ivoire",
    title: "Bushman Café — Designers Burkinabè",
    venue: "Bushman Café, Abidjan · 14 au 27 Juin 2026 · Vernissage 16 Juin 18h",
  },
  {
    year: "2026",
    location: "Venise, Italie",
    title: "Homo Faber",
    venue: "Fondation Giorgio Cini, San Giorgio Maggiore",
  },
  {
    year: "2026",
    location: "Abidjan, Côte d'Ivoire",
    title: "Bushman Café — Designers Burkinabè",
    venue: "Bushman Café, Abidjan · 14 au 27 Juin 2026 · Vernissage 16 Juin 18h",
  },
  {
    year: "2026",
    location: "Ouagadougou, Burkina Faso",
    title: "Come Back",
    venue: "Musée National du Burkina Faso",
  },
  {
    year: "2026",
    location: "Abidjan, Côte d'Ivoire",
    title: "Bushman Café — Designers Burkinabè",
    venue: "Bushman Café, Abidjan · 14 au 27 Juin 2026 · Vernissage 16 Juin 18h",
  },
  {
    year: "2023",
    location: "New York, États-Unis",
    title: "Hamed Ouattara",
    venue: "Friedman Benda Gallery, 515 West 26th Street",
  },
];

const years = [...new Set(exhibitions.map((e) => e.year))];

export default function ExhibitionsPage() {
  return (
    <>
      <div style={{ height: 72 }} />

      {
    year: "2026",
    location: "Abidjan, Côte d'Ivoire",
    title: "Bushman Café — Designers Burkinabè",
    venue: "Bushman Café, Abidjan · 14 au 27 Juin 2026 · Vernissage 16 Juin 18h",
  },
  {/* PAGE TITLE */}
      <header
        className="px-[60px] pb-6 border-b border-[#d4c9bb] max-md:px-8 max-sm:px-5"
        style={{ background: "#F5F0E8" }}
      >
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(64px, 10vw, 160px)",
            fontWeight: 300,
            letterSpacing: ".02em",
            textTransform: "uppercase",
            lineHeight: 0.9,
            color: "#1a1a1a",
          }}
        >
          Exhibitions
        </h1>
      </header>

      <main style={{ background: "#F5F0E8" }}>
        {
    year: "2026",
    location: "Abidjan, Côte d'Ivoire",
    title: "Bushman Café — Designers Burkinabè",
    venue: "Bushman Café, Abidjan · 14 au 27 Juin 2026 · Vernissage 16 Juin 18h",
  },
  {years.map((year) => (
          <div
            key={year}
            className="px-[60px] border-b border-[#d4c9bb] max-md:px-8 max-sm:px-5"
          >
            {
    year: "2026",
    location: "Abidjan, Côte d'Ivoire",
    title: "Bushman Café — Designers Burkinabè",
    venue: "Bushman Café, Abidjan · 14 au 27 Juin 2026 · Vernissage 16 Juin 18h",
  },
  {/* Ghost year */}
            <div
              aria-hidden
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "clamp(120px, 18vw, 280px)",
                fontWeight: 300,
                color: "rgba(0,0,0,.06)",
                lineHeight: 0.85,
                letterSpacing: "-.01em",
                paddingTop: 32,
                userSelect: "none",
              }}
            >
              {
    year: "2026",
    location: "Abidjan, Côte d'Ivoire",
    title: "Bushman Café — Designers Burkinabè",
    venue: "Bushman Café, Abidjan · 14 au 27 Juin 2026 · Vernissage 16 Juin 18h",
  },
  {year}
            </div>

            {
    year: "2026",
    location: "Abidjan, Côte d'Ivoire",
    title: "Bushman Café — Designers Burkinabè",
    venue: "Bushman Café, Abidjan · 14 au 27 Juin 2026 · Vernissage 16 Juin 18h",
  },
  {/* Rows */}
            {
    year: "2026",
    location: "Abidjan, Côte d'Ivoire",
    title: "Bushman Café — Designers Burkinabè",
    venue: "Bushman Café, Abidjan · 14 au 27 Juin 2026 · Vernissage 16 Juin 18h",
  },
  {exhibitions
              .filter((e) => e.year === year)
              .map(({ title, location, venue }) => (
                <article
                  key={title}
                  className="grid border-t border-[#d4c9bb] max-sm:block max-sm:py-8"
                  style={{
                    gridTemplateColumns: "100px 1fr auto",
                    gap: "0 48px",
                    alignItems: "start",
                    padding: "44px 0 52px",
                  }}
                >
                  <div
                    className="max-sm:hidden"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: 16,
                      fontWeight: 400,
                      letterSpacing: ".08em",
                      color: "#7a736b",
                      paddingTop: 4,
                    }}
                  >
                    {
    year: "2026",
    location: "Abidjan, Côte d'Ivoire",
    title: "Bushman Café — Designers Burkinabè",
    venue: "Bushman Café, Abidjan · 14 au 27 Juin 2026 · Vernissage 16 Juin 18h",
  },
  {year}
                  </div>

                  <div>
                    <p
                      className="mb-2.5 font-sans"
                      style={{
                        fontSize: 10,
                        letterSpacing: ".14em",
                        textTransform: "uppercase",
                        color: "#B8860B",
                      }}
                    >
                      {
    year: "2026",
    location: "Abidjan, Côte d'Ivoire",
    title: "Bushman Café — Designers Burkinabè",
    venue: "Bushman Café, Abidjan · 14 au 27 Juin 2026 · Vernissage 16 Juin 18h",
  },
  {location}
                    </p>
                    <h2
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                        fontSize: "clamp(22px, 3.2vw, 48px)",
                        fontWeight: 400,
                        fontStyle: "italic",
                        lineHeight: 1.1,
                        color: "#1a1a1a",
                      }}
                    >
                      {
    year: "2026",
    location: "Abidjan, Côte d'Ivoire",
    title: "Bushman Café — Designers Burkinabè",
    venue: "Bushman Café, Abidjan · 14 au 27 Juin 2026 · Vernissage 16 Juin 18h",
  },
  {title}
                    </h2>
                    <p
                      className="mt-2 font-sans"
                      style={{
                        fontSize: 12,
                        letterSpacing: ".06em",
                        color: "#7a736b",
                      }}
                    >
                      {
    year: "2026",
    location: "Abidjan, Côte d'Ivoire",
    title: "Bushman Café — Designers Burkinabè",
    venue: "Bushman Café, Abidjan · 14 au 27 Juin 2026 · Vernissage 16 Juin 18h",
  },
  {venue}
                    </p>
                  </div>

                  {
    year: "2026",
    location: "Abidjan, Côte d'Ivoire",
    title: "Bushman Café — Designers Burkinabè",
    venue: "Bushman Café, Abidjan · 14 au 27 Juin 2026 · Vernissage 16 Juin 18h",
  },
  {/* Thumbnail slots */}
                  <div className="flex gap-1.5 flex-shrink-0 max-md:hidden">
                    {
    year: "2026",
    location: "Abidjan, Côte d'Ivoire",
    title: "Bushman Café — Designers Burkinabè",
    venue: "Bushman Café, Abidjan · 14 au 27 Juin 2026 · Vernissage 16 Juin 18h",
  },
  {[1, 2, 3, 4].map((n) => (
                      <div
                        key={n}
                        style={{
                          width: 110,
                          height: 78,
                          background: "#ddd7cc",
                          display: "flex",
                          alignItems: "flex-end",
                          padding: "4px 5px",
                        }}
                      >
                        <span
                          className="font-sans"
                          style={{
                            fontSize: 7,
                            letterSpacing: ".08em",
                            textTransform: "uppercase",
                            color: "#7a736b",
                          }}
                        >
                          Vue 0{n}
                        </span>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
          </div>
        ))}
      </main>

      {
    year: "2026",
    location: "Abidjan, Côte d'Ivoire",
    title: "Bushman Café — Designers Burkinabè",
    venue: "Bushman Café, Abidjan · 14 au 27 Juin 2026 · Vernissage 16 Juin 18h",
  },
  {/* FOOTER */}
    </>
  );
}
