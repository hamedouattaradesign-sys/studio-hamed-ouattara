"use client";

import { useRef, useState, useCallback } from "react";
import Link from "next/link";
import { useLanguage } from "@/app/context/LanguageContext";

const CDN = "https://cdn.shopify.com/s/files/1/0713/7817/4110/files";

const bolibana = [
  { label: "Dioulassoba", sub: "Engine oil drums, sheet metal", dims: "182 × 154 × 50 cm · Éd. 5", src: `${CDN}/Ouattara_Dioulassoba_Dioula_s_Town_02_sm.jpg?v=1760744413`, href: "https://studiohamedouattara.com/products/dioulassoba-cabinet-bolibana-hamed-ouattara" },
  { label: "Ancestor", sub: "Engine oil drums, steel", dims: "2022 · Homo Faber 2026", src: `${CDN}/Ouattara_Ancestors_01_sm.jpg?v=1760744317`, href: "https://studiohamedouattara.com/products/ancestor-cabinet-bolibana-hamed-ouattara" },
  { label: "Budu", sub: "Engine oil drums, sheet metal", dims: "121 × 121 × 45 cm · Éd. 5", src: `${CDN}/Ouattara_Budu_Ethnicity_01_sm.jpg?v=1760744247`, href: "https://studiohamedouattara.com/products/budu-cabinet-bolibana-hamed-ouattara" },
  { label: "Balan", sub: "Engine oil drums, sheet metal", dims: "90 × 150 × 45 cm · Éd. 5", src: `${CDN}/Ouattara_Balan_African_Piano_Balafon_01_sm.jpg?v=1760744169`, href: "https://studiohamedouattara.com/products/balan-sideboard-bolibana-hamed-ouattara" },
  { label: "Dugu", sub: "Engine oil drums, sheet metal", dims: "140 × 110 × 40 cm · Éd. 5", src: `${CDN}/6B82881B-822B-4F90-8A94-B5F5FF4CE85D.jpg?v=1760720105`, href: "https://studiohamedouattara.com/products/dugu-cabinet-bolibana-hamed-ouattara" },
  { label: "Jimena", sub: "Reclaimed oil drum sheets, steel frame", dims: "85 × 40 × 130 cm", src: `${CDN}/JIMENA85X40X130cm.jpg?v=1760749763`, href: "https://studiohamedouattara.com/products/jimena-cabinet-bolibana-hamed-ouattara" },
];

const furniture = [
  { label: "Cabinet Ouaga", sub: "Recycled oil drum steel", dims: "2023", src: "/images/cabinet-ouaga.png", href: "https://studiohamedouattara.com/products/cabinet-ouaga" },
  { label: "Mariama", sub: "Upcycled oil drums, steel, mixed media", dims: "2022", src: "/images/mariama.png", href: "https://studiohamedouattara.com/products/mariama-storage-cabinet" },
  { label: "Luxe TV Console", sub: "Recycled oil drum steel", dims: "2023", src: "/images/luxe-tv.png", href: "https://studiohamedouattara.com/products/luxe-tv-sculptural-storage-console-in-recycled-oil-drum-metal" },
  { label: "Dlani Rouge", sub: "Recycled oil barrel, red & yellow", dims: "2022", src: "/images/dlani-rouge.png", href: "https://studiohamedouattara.com/products/dlani-upcycled-barrel-storage" },
  { label: "Dlani Bleu", sub: "Recycled oil barrel, blue & green", dims: "2022", src: "/images/dlani-bleu.png", href: "https://studiohamedouattara.com/products/dlani" },
];

const canvas = [
  { label: "Urban Rituals", sub: "Mixed media on canvas", dims: "150 × 150 cm · 2022", src: `${CDN}/cohesion150x150cm.jpg?v=1757569370`, href: "https://studiohamedouattara.com/products/urban-rituals" },
  { label: "Flame of the Ancestors", sub: "Original canvas", dims: "2022", src: `${CDN}/IMG_2070.png?v=1760056115`, href: "https://studiohamedouattara.com/products/flame-of-the-ancestors" },
  { label: "Ghost Archive", sub: "Original canvas", dims: "2022", src: `${CDN}/IMG_9586.jpg?v=1757387018`, href: "https://studiohamedouattara.com/products/ghost-archive" },
  { label: "Sacred Patterns", sub: "Original canvas", dims: "100 × 100 cm", src: `${CDN}/100x100cm.jpg?v=1757386320`, href: "https://studiohamedouattara.com/products/sacred-patterns" },
  { label: "Bobo Dioulasso", sub: "Original canvas", dims: "60 × 45 in", src: `${CDN}/BOBO60X45IN.jpg?v=1757385183`, href: "https://studiohamedouattara.com/products/bobo-dioulasso" },
  { label: "Backwards Future", sub: "Canvas folding & collage", dims: "2022", src: `${CDN}/IMG_2236_SnapseedCopy.jpg?v=1757294966`, href: "https://studiohamedouattara.com/products/backwards-future" },
  { label: "Council of Faces", sub: "Original canvas", dims: "35 × 70 in", src: `${CDN}/35x70inc.jpg?v=1757292317`, href: "https://studiohamedouattara.com/products/council-of-faces" },
  { label: "Whispers from the Sky", sub: "Original acrylic on canvas", dims: "2022", src: `${CDN}/IMG_2205_SnapseedCopy.jpg?v=1757865366`, href: "https://studiohamedouattara.com/products/whispers-from-the-sky" },
];

type Item = { label: string; sub: string; dims: string; src: string; href: string };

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
      <button onClick={() => scroll(-1)} aria-label="Précédent" className="absolute left-[-22px] top-1/2 -translate-y-1/2 z-10 w-11 h-11 border border-[#d4c9bb] bg-[#ffffff] items-center justify-center text-[15px] text-[#1a1a1a] transition-colors hover:bg-[#1a1a1a] hover:text-white hidden md:flex">←</button>
      <div
        ref={trackRef}
        className={`flex gap-2.5 overflow-x-auto scrollbar-none ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
        style={{ scrollSnapType: "x mandatory" }}
        onMouseDown={onMouseDown}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseLeave}
        onMouseMove={onMouseMove}
      >
        {items.map(({ label, sub, dims, src, href }) => (
          <div key={label} className="flex-none" style={{ scrollSnapAlign: "start", width: 264 }}>
            <a href={href} target="_blank" rel="noopener noreferrer">
              <div className="relative bg-[#e8e2d8] overflow-hidden" style={{ width: 264, aspectRatio: "4/5", height: "auto" }}>
                <img
                  src={src}
                  alt={label}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  onError={(e) => { (e.target as HTMLImageElement).style.opacity = "0.2"; }}
                />
              </div>
              <div className="mt-3 px-0.5">
                <p style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 14, color: "#1a1a1a", lineHeight: 1.3 }}>{label}</p>
                <p className="font-sans mt-1" style={{ fontSize: 11, color: "#7a736b" }}>{sub}</p>
                <p className="font-sans mt-0.5" style={{ fontSize: 10, color: "#B8860B" }}>{dims}</p>
              </div>
            </a>
          </div>
        ))}
      </div>
      <button onClick={() => scroll(1)} aria-label="Suivant" className="absolute right-[-22px] top-1/2 -translate-y-1/2 z-10 w-11 h-11 border border-[#d4c9bb] bg-[#ffffff] items-center justify-center text-[15px] text-[#1a1a1a] transition-colors hover:bg-[#1a1a1a] hover:text-white hidden md:flex">→</button>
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
