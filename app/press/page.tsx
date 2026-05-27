"use client";

import Link from "next/link";
import { useLanguage } from "@/app/context/LanguageContext";

const pressItems = [
  { num: "01", pub: "Jeune Afrique", type: "Magazine · Afrique francophone", label: "Couverture Jeune Afrique" },
  { num: "02", pub: "Artension", type: "Magazine · Art contemporain", label: "Couverture Artension" },
  { num: "03", pub: "Afrique Design", type: "Magazine · Design africain", label: "Couverture Afrique Design" },
  { num: "04", pub: "Design Week", type: "Magazine · Design international", label: "Couverture Design Week" },
];

export default function PressPage() {
  const { t } = useLanguage();
  return (
    <>
      {/* NAV SPACER */}
      <div style={{ height: 72 }} />

      {/* PAGE TITLE */}
      <header className="px-[60px] pb-8 border-b max-md:px-8 max-sm:px-5" style={{ background: "#000000", borderColor: "rgba(255,255,255,.12)" }}>
        <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(80px, 14vw, 220px)", fontWeight: 300, letterSpacing: ".02em", textTransform: "uppercase", lineHeight: .87, color: "#ffffff" }}>
          Press
        </h1>
      </header>

      {/* PRESS GRID */}
      <main style={{ background: "#000000" }}>
        <div className="px-[60px] max-md:px-8 max-sm:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2" style={{ borderLeft: "1px solid rgba(255,255,255,.12)" }}>
            {pressItems.map(({ num, pub, type, label }) => (
              <article
                key={num}
                className="flex flex-col transition-colors duration-300 hover:bg-white/[.03]"
                style={{ borderRight: "1px solid rgba(255,255,255,.12)", borderBottom: "1px solid rgba(255,255,255,.12)", padding: "56px 48px" }}
              >
                <span className="text-[10px] tracking-[.16em] uppercase mb-10 font-sans" style={{ color: "rgba(255,255,255,.45)", fontVariantNumeric: "tabular-nums" }}>{num}</span>

                {/* Cover slot */}
                <div
                  className="mb-8 flex items-end"
                  style={{ background: "#1e1e1e", width: "100%", maxWidth: 180, aspectRatio: "3/4", padding: "8px 10px" }}
                >
                  <span className="text-[8px] tracking-[.1em] uppercase" style={{ color: "rgba(255,255,255,.3)" }}>{label}</span>
                </div>

                <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(28px, 3.5vw, 52px)", fontWeight: 400, letterSpacing: ".04em", color: "#ffffff", lineHeight: 1, marginBottom: 10 }}>
                  {pub}
                </h2>
                <p className="text-[11px] tracking-[.1em] uppercase font-sans" style={{ color: "rgba(255,255,255,.45)" }}>{type}</p>
                <div style={{ width: 32, height: 1, background: "#B8860B", marginTop: 24 }} />
              </article>
            ))}
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="flex items-center justify-between flex-wrap gap-4 px-[60px] py-10 max-md:px-8 max-sm:px-5" style={{ background: "#000000", borderTop: "1px solid rgba(255,255,255,.12)" }}>
        <p className="text-[11px] tracking-[.06em] uppercase" style={{ color: "rgba(255,255,255,.45)" }}>© 2026 Hamed Ouattara. Tous droits réservés.</p>
        <ul className="flex gap-6 list-none">
          {[{ label: "À propos", href: "/about" }, { label: "Expositions", href: "/exhibitions" }, { label: "Contact", href: "/contact" }].map(({ label, href }) => (
            <li key={label}>
              <Link href={href} className="text-[11px] tracking-[.06em] uppercase transition-colors hover:text-white" style={{ color: "rgba(255,255,255,.45)" }}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </footer>
    </>
  );
}
