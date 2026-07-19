"use client";

import { useRef, useState, useCallback } from "react";
import { useLanguage } from "@/app/context/LanguageContext";

const CDN = "https://cdn.shopify.com/s/files/1/0713/7817/4110/files";

const bolibana = [
  { label: "Dioulassoba", sub: "Engine oil drums, sheet metal", dims: "W 60.63 × D 19.69 × H 71.66 in · 2022 · Ed. 5", src: `${CDN}/Ouattara_Dioulassoba_Dioula_s_Town_02_sm.jpg?v=1760744413`, href: "https://studiohamedouattara.com/products/dioulassoba-cabinet-bolibana-hamed-ouattara" },
  { label: "Ancestor", sub: "Engine oil drums, steel", dims: "W 39.38 × D 15.75 × H 61.42 in · 2022 · Homo Faber 2026", src: `${CDN}/Ouattara_Ancestors_01_sm.jpg?v=1760744317`, href: "https://studiohamedouattara.com/products/ancestor-cabinet-bolibana-hamed-ouattara" },
  { label: "Budu", sub: "Engine oil drums, sheet metal", dims: "W 47.64 × D 17.72 × H 47.64 in · 2022 · Ed. 5", src: `${CDN}/Ouattara_Budu_Ethnicity_01_sm.jpg?v=1760744247`, href: "https://studiohamedouattara.com/products/budu-cabinet-bolibana-hamed-ouattara" },
  { label: "Balan", sub: "Engine oil drums, sheet metal", dims: "W 59.06 × D 17.72 × H 35.44 in · 2022 · Ed. 5", src: `${CDN}/Ouattara_Balan_African_Piano_Balafon_01_sm.jpg?v=1760744169`, href: "https://studiohamedouattara.com/products/balan-sideboard-bolibana-hamed-ouattara" },
  { label: "Dugu", sub: "Engine oil drums, sheet metal", dims: "W 43.71 × D 17.72 × H 55.12 in · 2022 · Ed. 5", src: `${CDN}/6B82881B-822B-4F90-8A94-B5F5FF4CE85D.jpg?v=1760720105`, href: "https://studiohamedouattara.com/products/dugu-cabinet-bolibana-hamed-ouattara" },
  { label: "Jimena", sub: "Reclaimed oil drum sheets, steel frame", dims: "W 33.47 × D 17.72 × H 51.19 in · 2022 · Ed. 5", src: `${CDN}/JIMENA85X40X130cm.jpg?v=1760749763`, href: "https://studiohamedouattara.com/products/jimena-cabinet-bolibana-hamed-ouattara" },
];

const furniture = [
  { label: "Cabinet Ouaga", sub: "Reclaimed oil drum, 1 door", dims: "W 27.56 × D 15.75 × H 35.44 in · 2015", src: "/images/cabinet-ouaga.png", href: "https://studiohamedouattara.com/products/cabinet-ouaga" },
  { label: "Mariama", sub: "Reclaimed oil drum, drawers & open shelves", dims: "W 39.4 × D 13.8 × H 47.2 in · 2023", src: "/images/mariama.png", href: "https://studiohamedouattara.com/products/mariama-storage-cabinet" },
  { label: "Luxe TV Console", sub: "Media console, 2 doors, 1 sliding door, 6 drawers", dims: "W 74.02 × D 15.75 × H 31.5 in · 2010", src: "/images/luxe-tv.png", href: "https://studiohamedouattara.com/products/luxe-tv-sculptural-storage-console-in-recycled-oil-drum-metal" },
  { label: "Dlani Rouge", sub: "Reclaimed oil barrel stool, 2 drawers, 3 legs", dims: "Ø 15.75 × H 19.69 in · 2005", src: "/images/dlani-rouge.png", href: "https://studiohamedouattara.com/products/dlani-upcycled-barrel-storage" },
  { label: "Dlani Bleu", sub: "Reclaimed oil barrel stool, 2 drawers, 3 legs", dims: "Ø 15.75 × H 19.69 in · 2005", src: "/images/dlani-bleu.png", href: "https://studiohamedouattara.com/products/dlani" },
];

const canvas = [
  { label: "Urban Rituals", sub: "Mixed media on canvas", dims: "59 × 59 in · 2022", src: `${CDN}/cohesion150x150cm.jpg?v=1757569370`, href: "https://studiohamedouattara.com/products/urban-rituals" },
  { label: "Flame of the Ancestors", sub: "Mixed media on canvas", dims: "2022", src: `${CDN}/IMG_2070.png?v=1760056115`, href: "https://studiohamedouattara.com/products/flame-of-the-ancestors" },
  { label: "Ghost Archive", sub: "Mixed media on canvas", dims: "2022", src: `${CDN}/IMG_9586.jpg?v=1757387018`, href: "https://studiohamedouattara.com/products/ghost-archive" },
  { label: "Sacred Patterns", sub: "Original canvas", dims: "39 × 39 in · 2022", src: `${CDN}/100x100cm.jpg?v=1757386320`, href: "https://studiohamedouattara.com/products/sacred-patterns" },
  { label: "Bobo Dioulasso", sub: "Mixed media on canvas", dims: "60 × 45 in · 2022", src: `${CDN}/BOBO60X45IN.jpg?v=1757385183`, href: "https://studiohamedouattara.com/products/bobo-dioulasso" },
  { label: "Backwards Future", sub: "Canvas folding & collage", dims: "2022", src: `${CDN}/IMG_2236_SnapseedCopy.jpg?v=1757294966`, href: "https://studiohamedouattara.com/products/backwards-future" },
  { label: "Council of Faces", sub: "Mixed media on canvas", dims: "35 × 70 in · 2022", src: `${CDN}/35x70inc.jpg?v=1757292317`, href: "https://studiohamedouattara.com/products/council-of-faces" },
  { label: "Whispers from the Sky", sub: "Acrylic on canvas", dims: "2022", src: `${CDN}/IMG_2205_SnapseedCopy.jpg?v=1757865366`, href: "https://studiohamedouattara.com/products/whispers-from-the-sky" },
];

type Item = { label: string; sub: string; dims: string; src: string; href: string };

function Carousel({ items, previousLabel, nextLabel }: { items: Item[]; previousLabel: string; nextLabel: string }) {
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
      <button onClick={() => scroll(-1)} aria-label={previousLabel} className="absolute left-[-22px] top-1/2 -translate-y-1/2 z-10 w-11 h-11 border border-[#d4c9bb] bg-[#ffffff] items-center justify-center text-[15px] text-[#1a1a1a] transition-colors hover:bg-[#1a1a1a] hover:text-white hidden md:flex">←</button>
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
            <a href={`mailto:studiohamedouattarabf@gmail.com?subject=Acquisition Enquiry — ${label}&body=Hello, I am interested in acquiring ${label}. Please send me more information.`}>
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
      <button onClick={() => scroll(1)} aria-label={nextLabel} className="absolute right-[-22px] top-1/2 -translate-y-1/2 z-10 w-11 h-11 border border-[#d4c9bb] bg-[#ffffff] items-center justify-center text-[15px] text-[#1a1a1a] transition-colors hover:bg-[#1a1a1a] hover:text-white hidden md:flex">→</button>
    </div>
  );
}

function SeriesBlock({ id, name, items, viewAllLabel, previousLabel, nextLabel }: { id: string; name: string; items: Item[]; viewAllLabel: string; previousLabel: string; nextLabel: string }) {
  return (
    <section id={id} className="px-[60px] py-[80px] border-b border-[#d4c9bb] max-md:px-8 max-md:py-16 max-sm:px-5" style={{ background: "#ffffff" }}>
      <div className="flex items-baseline justify-between mb-10 max-md:flex-col max-md:gap-3">
        <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(36px, 5.5vw, 88px)", fontWeight: 400, letterSpacing: ".05em", textTransform: "uppercase", color: "#1a1a1a", lineHeight: 1 }}>{name}</h2>
        <a href="/contact" className="text-[10px] tracking-[.14em] uppercase text-[#7a736b] border-b border-[#d4c9bb] pb-px hover:text-[#B8860B] hover:border-[#B8860B] whitespace-nowrap">{viewAllLabel}</a>
      </div>
      <Carousel items={items} previousLabel={previousLabel} nextLabel={nextLabel} />
    </section>
  );
}

export default function WorksPage() {
  const { t } = useLanguage();
  return (
    <>
      <header className="pt-[136px] px-[60px] pb-4 border-b border-[#d4c9bb] max-md:px-8 max-sm:px-5" style={{ background: "#ffffff" }}>
        <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(60px, 9vw, 148px)", fontWeight: 300, letterSpacing: ".03em", textTransform: "uppercase", lineHeight: .92, color: "#1a1a1a" }}>
          {t.works}
        </h1>
      </header>

      <main>
        <SeriesBlock id="bolibana" name={t.bolibanaLabel} items={bolibana} viewAllLabel={t.viewAllSeries} previousLabel={t.previous} nextLabel={t.next} />
        <SeriesBlock id="furniture" name={t.furnitureLabel} items={furniture} viewAllLabel={t.viewAllSeries} previousLabel={t.previous} nextLabel={t.next} />
        <SeriesBlock id="canvas" name={t.canvasLabel} items={canvas} viewAllLabel={t.viewAllSeries} previousLabel={t.previous} nextLabel={t.next} />
      </main>
    </>
  );
}
