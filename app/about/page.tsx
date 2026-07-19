"use client";

import Link from "next/link";
import { useLanguage } from "@/app/context/LanguageContext";

export default function AboutPage() {
  const { t } = useLanguage();
  const museums = [
    { city: t.cityLondon, name: "Victoria and Albert\nMuseum" },
    { city: t.cityParis, name: "Centre\nPompidou" },
    { city: t.cityWeil, name: "Vitra Design\nMuseum" },
    { city: t.cityNewYork, name: "Brooklyn\nMuseum" },
    { city: t.cityDenver, name: "Denver Art\nMuseum" },
  ];
  return (
    <>
      {/* PORTRAIT + STATEMENT */}
      <section className="mt-[72px] grid grid-cols-1 md:grid-cols-2 border-b border-[#d4c9bb]" style={{ minHeight: 0 }}>
        <div className="overflow-hidden" style={{ minHeight: 0, maxHeight: "100vh" }}>
          <img src="/images/portrait.jpg" alt="Hamed Ouattara" style={{ width: "100%", height: "100%", maxHeight: "100vh", objectFit: "cover", objectPosition: "center top" }} />
        </div>
        <div className="flex flex-col justify-center px-16 py-20 border-t md:border-t-0 md:border-l border-[#d4c9bb]" style={{ background: "#F5F0E8" }}>
          <span className="text-[10px] tracking-[.16em] uppercase text-[#B8860B] mb-7 font-sans">{t.statementLabel}</span>
          <blockquote style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(28px, 3.5vw, 54px)", fontWeight: 300, fontStyle: "italic", lineHeight: 1.18, color: "#1a1a1a" }}>
            &ldquo;{t.aboutQuote}&rdquo;
          </blockquote>
        </div>
      </section>

      {/* BIO */}
      <section className="grid grid-cols-1 md:grid-cols-2 border-b border-[#d4c9bb]" style={{ background: "#F5F0E8" }}>
        <div className="px-[60px] py-20 border-b md:border-b-0 md:border-r border-[#d4c9bb] max-md:px-8 max-sm:px-5">
          <span className="text-[10px] tracking-[.18em] uppercase text-[#B8860B] mb-7 block font-sans">{t.biographyLabel}</span>
          <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(36px, 4vw, 64px)", fontWeight: 400, letterSpacing: ".04em", textTransform: "uppercase", lineHeight: 1, color: "#1a1a1a", marginBottom: 48 }}>
            Hamed<br />Ouattara
          </h1>
        </div>
        <div className="px-[60px] py-20 max-md:px-8 max-sm:px-5 flex flex-col justify-center">
          <p className="text-[16px] leading-[1.72] text-[#3a3835] mb-5">
            {t.aboutBio1}
          </p>
          <p className="text-[16px] leading-[1.72] text-[#3a3835] mb-5">
            {t.aboutBio2}
          </p>
          <p className="text-[16px] leading-[1.72] text-[#3a3835]">
            {t.aboutBio3}
          </p>
        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="px-[60px] py-20 max-md:px-8 max-sm:px-5" style={{ background: "#1a1a1a" }}>
        <span className="text-[10px] tracking-[.18em] uppercase text-[#B8860B] mb-7 block font-sans">{t.collectionsSectionLabel}</span>
        <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(32px, 4.5vw, 72px)", fontWeight: 300, letterSpacing: ".06em", textTransform: "uppercase", lineHeight: 1, color: "#ffffff", marginBottom: 64 }}>
          {t.worksInCollections}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-0">
          {museums.map(({ city, name }, i) => (
            <div key={city} className="py-7" style={{ borderLeft: i === 0 ? "none" : "1px solid rgba(255,255,255,.15)", paddingLeft: i === 0 ? 0 : 24 }}>
              <p className="text-[10px] tracking-[.12em] uppercase mb-1.5 font-sans" style={{ color: "rgba(255,255,255,.45)" }}>{city}</p>
              <p style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(14px, 1.5vw, 20px)", fontWeight: 400, color: "#ffffff", lineHeight: 1.25 }}>
                {name.split("\n").map((line, j) => <span key={j} className="block">{line}</span>)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
    </>
  );
}
