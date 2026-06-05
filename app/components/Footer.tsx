"use client";
import { useLanguage } from "@/app/context/LanguageContext";

export default function Footer() {
  return (
    <footer className="flex items-center justify-between flex-wrap gap-4 px-[60px] py-10 border-t border-[#d4c9bb] max-md:px-8 max-sm:px-5" style={{ background: "#F5F0E8" }}>
      <p className="font-sans text-[11px] tracking-[.06em] uppercase text-[#7a736b]">© 2026 Hamed Ouattara. Tous droits réservés.</p>
      <div className="flex items-center gap-6">
        <a href="https://www.instagram.com/studiohamedouattara" target="_blank" rel="noopener noreferrer" className="font-sans text-[11px] tracking-[.06em] uppercase text-[#7a736b] hover:text-[#B8860B] transition-colors">Instagram</a>
        <a href="https://www.facebook.com/StudioHamedOuattara" target="_blank" rel="noopener noreferrer" className="font-sans text-[11px] tracking-[.06em] uppercase text-[#7a736b] hover:text-[#B8860B] transition-colors">Facebook</a>
        <a href="https://web.facebook.com/hamed.ouattara1" target="_blank" rel="noopener noreferrer" className="font-sans text-[11px] tracking-[.06em] uppercase text-[#7a736b] hover:text-[#B8860B] transition-colors">Brasonkabra</a>
      </div>
    </footer>
  );
}
