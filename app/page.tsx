"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { useLanguage } from "@/app/context/LanguageContext";

const BASE = "https://studiohamedouattara.com";

const seriesBolibana = [
  { label: "Dioulassoba", src: `${BASE}/cdn/shop/files/Ouattara_Dioulassoba_Dioula_s_Town_02_sm.jpg`, href: "/works#bolibana" },
  { label: "Ancestor", src: `${BASE}/cdn/shop/files/Ouattara_Ancestors_01_sm.jpg`, href: "/works#bolibana" },
  { label: "Budu", src: `${BASE}/cdn/shop/files/Ouattara_Budu_Ethnicity_01_sm.jpg`, href: "/works#bolibana" },
  { label: "Mariama", src: `${BASE}/cdn/shop/files/8DB5823B-6FAF-4395-AD85-E066082E3880.png`, href: "/works#bolibana" },
];

const seriesFurniture = [
  { label: "Mariama", src: `${BASE}/cdn/shop/files/8DB5823B-6FAF-4395-AD85-E066082E3880.png`, href: "/works#furniture" },
  { label: "Cohesion", src: `${BASE}/cdn/shop/files/cohesion150x150cm.jpg`, href: "/works#furniture" },
];

const seriesCanvas = [
  { label: "Cohesion", src: `${BASE}/cdn/shop/files/cohesion150x150cm.jpg`, href: "/works#canvas" },
];

type CarouselItem = { label: string; src: string; href: string };

function Carousel({ items }: { items: CarouselItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const scroll = (dir: number) => {
    trackRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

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
        {items.map(({ label, src, href }) => (
          <div key={label} className="flex-none" style={{ scrollSnapAlign: "start" }}>
            <Link href={href}>
              <div className="relative bg-[#e0d8cc] overflow-hidden" style={{ width: 264, height: 360 }}>
                <img src={src} alt={label} className="w-full h-full object-contain p-3 transition-transform duration-500 hover:scale-[1.03]" onError={(e) => { (e.target as HTMLImageElement).style.opacity = "0"; }} />
                <span className="absolute bottom-2 left-3 text-[9px] tracking-[.1em] uppercase text-[#7a736b]">{label}</span>
              </div>
            </Link>
          </div>
        ))}
      </div>
      <button onClick={() => scroll(1)} aria-label="Suivant" className="absolute right-[-22px] top-1/2 -translate-y-1/2 z-10 w-11 h-11 border border-[#d4c9bb] bg-[#F5F0E8] items-center justify-center text-[15px] text-[#1a1a1a] transition-colors hover:bg-[#1a1a1a] hover:text-[#F5F0E8] hidden md:flex">→</button>
    </div>
  );
}

function SeriesSection({ name, href, items }: { name: string; href: string; items: CarouselItem[] }) {
  return (
    <section className="px-[60px] py-[88px] border-b border-[#d4c9bb] max-md:px-8 max-md:py-16 max-sm:px-5" style={{ background: "#F5F0E8" }}>
      <div className="flex items-baseline justify-between mb-9 max-md:flex-col max-md:gap-3">
        <h2 className="font-serif font-normal tracking-[.06em] uppercase text-[#1a1a1a] leading-none" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(30px, 4vw, 60px)" }}>{name}</h2>
        <Link href={href} className="text-[11px] tracking-[.12em] uppercase text-[#B8860B] border-b border-[#B8860B] pb-px hover:opacity-65 whitespace-nowrap">Voir tout →</Link>
      </div>
      <Carousel items={items} />
    </section>
  );
}

export default function HomePage() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <section className="relative overflow-hidden" style={{ height: "100vh", minHeight: 600 }}>
        <div className="w-full h-full flex items-center justify-center" style={{ background: "#e0d8cc" }}>
          <span className="text-[10px] tracking-[.14em] uppercase text-[#7a736b] text-center px-6">Image principale — remplacer par votre photo</span>
        </div>
        <div aria-hidden className="absolute top-0 left-0 right-0 pointer-events-none z-10" style={{ height: 200, background: "linear-gradient(to bottom, rgba(0,0,0,.38) 0%, transparent 100%)" }} />
        <div aria-hidden className="absolute bottom-0 left-0 right-0 pointer-events-none" style={{ height: "55%", background: "linear-gradient(to top, rgba(0,0,0,.52) 0%, transparent 100%)" }} />
        <div className="absolute bottom-0 left-0 right-0 px-[60px] pb-[52px] max-md:px-8 max-sm:px-5">
          <h1 className="font-light tracking-[.04em] uppercase text-white leading-[.95]" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(52px, 7.5vw, 128px)" }}>Hamed<br />Ouattara</h1>
        </div>
      </section>

      <main id="content">
        <SeriesSection name="Bolibana Collection" href="/works#bolibana" items={seriesBolibana} />
        <SeriesSection name="Furniture & Sculptures" href="/works#furniture" items={seriesFurniture} />
        <SeriesSection name="Works on Canvas" href="/works#canvas" items={seriesCanvas} />
      </main>

      <footer className="flex items-center justify-between flex-wrap gap-4 px-[60px] py-10 border-t border-[#d4c9bb] max-md:px-8 max-sm:px-5" style={{ background: "#F5F0E8" }}>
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
