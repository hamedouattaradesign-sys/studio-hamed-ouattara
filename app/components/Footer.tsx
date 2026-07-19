"use client";
import { useLanguage } from "@/app/context/LanguageContext";

const SOCIAL = {
  instagram: "https://www.instagram.com/studiohamedouattara",
  facebook:  "https://www.facebook.com/StudioHamedOuattara",
  youtube:   "https://www.youtube.com/@StudioHamedOuattara",
};

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="flex items-center justify-between flex-wrap gap-4 px-[60px] py-10 border-t border-[#d4c9bb] max-md:px-8 max-sm:px-5" style={{ background: "#F5F0E8" }}>
      <p className="font-sans text-[11px] tracking-[.06em] uppercase text-[#7a736b]">
        © 2026 Hamed Ouattara. {t.allRightsReserved}
      </p>
      <div className="flex items-center gap-6">
        <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="font-sans text-[11px] tracking-[.06em] uppercase text-[#7a736b] hover:text-[#B8860B] transition-colors">Instagram</a>
        <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" className="font-sans text-[11px] tracking-[.06em] uppercase text-[#7a736b] hover:text-[#B8860B] transition-colors">Facebook</a>
        <a href={SOCIAL.youtube} target="_blank" rel="noopener noreferrer" className="font-sans text-[11px] tracking-[.06em] uppercase text-[#7a736b] hover:text-[#B8860B] transition-colors">YouTube</a>
      </div>
    </footer>
  );
}
