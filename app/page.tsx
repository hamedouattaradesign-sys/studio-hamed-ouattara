"use client";

import Link from "next/link";

const CDN = "https://cdn.shopify.com/s/files/1/0713/7817/4110/files";

const mosaicImages = [
  `${CDN}/Ouattara_Dioulassoba_Dioula_s_Town_02_sm.jpg?v=1760744413`,
  `${CDN}/Ouattara_Ancestors_01_sm.jpg?v=1760744317`,
  `${CDN}/Ouattara_Budu_Ethnicity_01_sm.jpg?v=1760744247`,
  `${CDN}/Ouattara_Balan_African_Piano_Balafon_01_sm.jpg?v=1760744169`,
  `${CDN}/6B82881B-822B-4F90-8A94-B5F5FF4CE85D.jpg?v=1760720105`,
  `${CDN}/JIMENA85X40X130cm.jpg?v=1760749763`,
  `${CDN}/8DB5823B-6FAF-4395-AD85-E066082E3880.png`,
  `${CDN}/31BA693E-28AB-4093-BE9B-A01003F2F9162.png`,
  `${CDN}/2A1B931F-6941-4E0C-A1F9-36F89073948F_1.png`,
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden" style={{ height: "100vh", minHeight: 600 }}>
        <img
          src="/images/ancestor-hero.png"
          alt="Hamed Ouattara"
          style={{ objectFit: "cover", objectPosition: "center center", width: "100%", height: "100%", background: "#e8e3db" }}
        />
        <div aria-hidden className="absolute top-0 left-0 right-0 pointer-events-none z-10" style={{ height: 200, background: "linear-gradient(to bottom, rgba(0,0,0,.38) 0%, transparent 100%)" }} />
        <div aria-hidden className="absolute bottom-0 left-0 right-0 pointer-events-none" style={{ height: "55%", background: "linear-gradient(to top, rgba(0,0,0,.52) 0%, transparent 100%)" }} />
        <div className="absolute bottom-0 left-0 right-0 px-[60px] pb-[52px] max-md:px-8 max-sm:px-5">
          <h1 className="font-light tracking-[.04em] uppercase text-white leading-[.95]" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(52px, 7.5vw, 128px)" }}>
            Hamed<br />Ouattara
          </h1>
        </div>
      </section>

      {/* MOSAIC */}
      <section style={{ background: "#F5F0E8", padding: "3px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gridAutoRows: "clamp(180px, 22vw, 300px)",
            gap: "3px",
          }}
        >
          {/* img1 — grand, 2 colonnes × 2 rangées */}
          <div style={{ gridColumn: "1 / 3", gridRow: "1 / 3", overflow: "hidden" }}>
            <img src={mosaicImages[0]} alt="" className="transition-transform duration-700 hover:scale-[1.04]" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
          {/* img2 */}
          <div style={{ overflow: "hidden" }}>
            <img src={mosaicImages[1]} alt="" className="transition-transform duration-700 hover:scale-[1.04]" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
          {/* img3 */}
          <div style={{ overflow: "hidden" }}>
            <img src={mosaicImages[2]} alt="" className="transition-transform duration-700 hover:scale-[1.04]" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
          {/* img4 */}
          <div style={{ overflow: "hidden" }}>
            <img src={mosaicImages[3]} alt="" className="transition-transform duration-700 hover:scale-[1.04]" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
          {/* img5 */}
          <div style={{ overflow: "hidden" }}>
            <img src={mosaicImages[4]} alt="" className="transition-transform duration-700 hover:scale-[1.04]" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
          {/* img6 */}
          <div style={{ overflow: "hidden" }}>
            <img src={mosaicImages[5]} alt="" className="transition-transform duration-700 hover:scale-[1.04]" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
          {/* img7 — gauche */}
          <div style={{ overflow: "hidden" }}>
            <img src={mosaicImages[6]} alt="" className="transition-transform duration-700 hover:scale-[1.04]" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
          {/* img8 — large droite, 2 colonnes × 2 rangées */}
          <div style={{ gridColumn: "2 / 4", gridRow: "4 / 6", overflow: "hidden" }}>
            <img src={mosaicImages[7]} alt="" className="transition-transform duration-700 hover:scale-[1.04]" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
          {/* img9 */}
          <div style={{ overflow: "hidden" }}>
            <img src={mosaicImages[8]} alt="" className="transition-transform duration-700 hover:scale-[1.04]" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
        </div>
      </section>

      {/* NEWS & EXHIBITIONS */}
      <section style={{ background: "#0d0d0d", borderTop: "1px solid rgba(255,255,255,.10)" }}>
        <div className="px-[60px] max-md:px-8 max-sm:px-5" style={{ borderBottom: "1px solid rgba(255,255,255,.10)" }}>
          <p className="text-[10px] tracking-[.2em] uppercase font-sans py-6" style={{ color: "rgba(255,255,255,.4)" }}>News &amp; Exhibitions</p>
        </div>

        {/* Come Back */}
        <a
          href="https://lefaso.net/spip.php?article145938"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col md:flex-row md:items-center justify-between px-[60px] py-10 max-md:px-8 max-sm:px-5 transition-colors hover:bg-white/[.03]"
          style={{ borderBottom: "1px solid rgba(255,255,255,.10)", gap: "16px" }}
        >
          <div>
            <p className="font-sans text-[10px] tracking-[.16em] uppercase mb-3" style={{ color: "#B8860B" }}>Exposition en cours</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(28px, 4vw, 64px)", fontWeight: 300, letterSpacing: ".04em", color: "#ffffff", lineHeight: 1 }}>Come Back</h2>
            <p className="font-sans mt-2 text-[12px]" style={{ color: "rgba(255,255,255,.5)" }}>Musée National du Burkina Faso · Ouagadougou</p>
          </div>
          <span className="font-sans text-[11px] tracking-[.14em] uppercase whitespace-nowrap" style={{ color: "#B8860B" }}>Lire l&apos;article →</span>
        </a>

        {/* Bushman Café */}
        <div className="flex flex-col md:flex-row md:items-center justify-between px-[60px] py-10 max-md:px-8 max-sm:px-5" style={{ gap: "16px" }}>
          <div>
            <p className="font-sans text-[10px] tracking-[.16em] uppercase mb-3" style={{ color: "#B8860B" }}>À venir · 14 – 27 Juin 2026</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(28px, 4vw, 64px)", fontWeight: 300, letterSpacing: ".04em", color: "#ffffff", lineHeight: 1 }}>Bushman Café</h2>
            <p className="font-sans mt-2 text-[12px]" style={{ color: "rgba(255,255,255,.5)" }}>Abidjan, Côte d&apos;Ivoire · Vernissage Mardi 16 Juin 2026, 18h</p>
          </div>
        </div>
      </section>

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
