"use client";

import { useRef, useState, useCallback } from "react";
import Link from "next/link";
import { useLanguage } from "@/app/context/LanguageContext";

const BASE = "https://studiohamedouattara.com";

const bolibana = [
  { label: "Dioulassoba", sub: "Upcycled oil drums, powder-coated steel", src: `${BASE}/cdn/shop/files/Ouattara_Dioulassoba_Dioula_s_Town_02_sm.jpg`, href: "https://studiohamedouattara.com/products/dioulassoba-cabinet-bolibana-hamed-ouattara" },
  { label: "Ancestor", sub: "Upcycled oil drums, steel", src: `${BASE}/cdn/shop/files/Ouattara_Ancestors_01_sm.jpg`, href: "https://studiohamedouattara.com/products/ancestor-cabinet-bolibana-hamed-ouattara" },
  { label: "Budu", sub: "Upcycled oil drums, steel", src: `${BASE}/cdn/shop/files/Ouattara_Budu_Ethnicity_01_sm.jpg`, href: "https://studiohamedouattara.com/products/budu-cabinet-bolibana-hamed-ouattara" },
  { label: "Balan", sub: "Reclaimed oil drum sheets, steel", src: `${BASE}/cdn/shop/files/balan_sm.jpg`, href: "https://studiohamedouattara.com/products/balan" },
  { label: "Dugu", sub: "Reclaimed oil drum sheets, powder-coated steel", src: `${BASE}/cdn/shop/files/dugu_sm.jpg`, href: "https://studiohamedouattara.com/products/dugu" },
  { label: "Jimena", sub: "Reclaimed oil drum sheets, steel frame", src: `${BASE}/cdn/shop/files/jimena_sm.jpg`, href: "https://studiohamedouattara.com/products/jimena" },
];

const furniture = [
  { label: "Mariama", sub: "Upcycled oil drums, steel, mixed media", src: `${BASE}/cdn/shop/files/8DB5823B-6FAF-4395-AD85-E066082E3880.png`, href: "https://studiohamedouattara.com/products/mariama-storage-cabinet" },
  { label: "Soundiata", sub: "Upcycled oil drums, steel", src: `${BASE}/cdn/shop/files/soundiata_sm.jpg`, href: "https://studiohamedouattara.com/products/soundiata" },
  { label: "Kolo", sub: "Upcycled oil drums", src: `${BASE}/cdn/shop/files/kolo_sm.jpg`, href: "https://studiohamedouattara.com/products/kolo" },
  { label: "Dlani", sub: "Upcycled oil drums, steel", src: `${BASE}/cdn/shop/files/dlani_sm.jpg`, href: "https://studiohamedouattara.com/products/dlani" },
];

const canvas = [
  { label: "Cohesion", sub: "Mixed media, upcycled oil drums", src: `${BASE}/cdn/shop/files/cohesion150x150cm.jpg`, href: "https://studiohamedouattara.com/products/urban-rituals" },
];

type Item = { label: string; sub: string; src: string; href: string };

function Carousel({ items }: { items: Item[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const scroll = (dir: number) => trackRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });

  const onMouseDown = (e: React.MouseEvent) => {
    setDragging(true);
    startX.current = e.pageX - (trackRef.current?.offsetLeft ?? 0);
    scrollLeft.current = trackRef.current?.scrollLeft ?? 0;
  };
  const onMouseUp = () => setDragging(false);
  const onMouseLeave = () => setDragging(false);
  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!dragging || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    trackRef.current.scrollLeft = scrollLeft.current - (x - startX.current) * 1.6;
  }, [dragging]);

  return (
    <div className="relative px-0.5">
      <button onClick={() => scroll(-1)} aria-label="Précédent" className="absolute left-[-22px] top-1/2 -translate-y-1/2 z-10 w-11 h-11 border border-[#d4c9bb] bg-[#F5F0E8] items-center justify-center text-[15px] text-[#1a1a1a] transition-colors hover:bg-[#1a1a1a] hover:text-[#F5F0E8] hidden md:flex">←</button>
      <div ref={trackRef} className={`flex gap-2.5 overflow-x-auto scrollbar-none ${dragging ? "cursor-grabbing" : "cursor-grab"}`} style={{ scrollSnapType: "x mandatory" }} onMouseDown={onMouseDown} onMouseUp={onMouseUp} onMouseLeave={onMouseLeave} onMouseMove={onMouseMove}>
        {items.map(({ label, sub, src, href }) => (
          <div key={label} className="flex-none" style={{ scrollSnapAlign: "start" }}>
            <a href={href} target="_blank" rel="noopener noreferrer">
              <div className="relative bg-[#e0d8cc] overflow-hidden" style={{ width: 264, height: 360 }}>
                <img src={src} alt={label} className="w-full h-full object-contain p-3 transition-transform duration-500 hover:scale-[1.03]" onError={(e) => { (e.target as HTMLImageElement).style.opacity = "0"; }} />
                <span className="absolute bottom-2 left-3 text-[9px] tracking-[.1em] uppercase text-[#7a736b]">{label}</span>
              </div>
              <div className="mt-3 px-0.5">
                <p className="text-[11px] text-[#7a736b] mt-1">{sub}</p>
              </div>
            </a>
          </div>
        ))}
      </div>
      <button onClick={() => scroll(1)} aria-label="Suivant" className="absolute right-[-22px] top-1/2 -translate-y-1/2 z-10 w-11 h-11 border border-[#d4c9bb] bg-[#F5F0E8] items-center justify-center text-[15px] text-[#1a1a1a] transition-colors hover:bg-[#1a1a1a] hover:text-[#F5F0E8] hidden md:flex">→</button>
    </div>
  );
}

function SeriesBlock({ id, name, items }: { id: string; name: string; items: Item[] }) {
  return (
    <section id={id} className="px-[60px] py-[80px] border-b border-[#d4c9bb] max-md:px-8 max-md:py-16 max-sm:px-5" style={{ background: "#ffffff" }}>
      <div className="flex items-baseline justify-between mb-10 max-md:flex-col max-md:gap-3">
        <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(36px, 5.5vw, 88px)", fontWeight: 400, letterSpacing: ".05em", textTransform: "uppercase", color: "#1a1a1a", lineHeight: 1 }}>{name}</h2>
        <a href="https://studiohamedouattara.com" target="_blank" rel="noopener noreferrer" className="text-[10px] tracking-[.14em] uppercase text-[#7a736b] border-b border-[#d4c9bb] pb-px hover:text-[#B8860B] hover:border-[#B8860B] whitespace-nowrap">View All Series →</a>
      </div>
      <Carousel items={items} />
    </section>
  );
}

export default function WorksPage() {
  const { t } = useLanguage();
  return (
    <>
      {/* PAGE HEADER */}
      <header className="pt-[136px] px-[60px] pb-4 border-b border-[#d4c9bb] max-md:px-8 max-sm:px-5" style={{ background: "#ffffff" }}>
        <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(60px, 9vw, 148px)", fontWeight: 300, letterSpacing: ".03em", textTransform: "uppercase", lineHeight: .92, color: "#1a1a1a" }}>
          Artwork
        </h1>
      </header>

      <main>
        <SeriesBlock id="bolibana" name="Bolibana Collection" items={bolibana} />
        <SeriesBlock id="furniture" name="Furniture & Sculptures" items={furniture} />
        <SeriesBlock id="canvas" name="Works on Canvas" items={canvas} />
      </main>

      <footer className="flex items-center justify-between flex-wrap gap-4 px-[60px] py-10 border-t border-[#d4c9bb] max-md:px-8 max-sm:px-5" style={{ background: "#ffffff" }}>
        <p className="text-[11px] tracking-[.06em] uppercase text-[#7a736b]">© 2026 Hamed Ouattara. Tous droits réservés.</p>
        <ul className="flex gap-6 list-none">
          {[{ label: "À propos", href: "/about" }, { label: "Presse", href: "/press" }, { label: "Contact", href: "/contact" }].map(({ label, href }) => (
            <li key={label}><Link href={href} className="text-[11px] tracking-[.06em] uppercase text-[#7a736b] hover:text-[#B8860B]">{label}</Link></li>
          ))}
        </ul>
      </footer>
    </>
  );
}
