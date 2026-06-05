"use client";
import { useLanguage } from "@/app/context/LanguageContext";

export default function StoreBanner() {
  const { t } = useLanguage();
  return (
    <div className="fixed top-0 left-0 right-0 z-60 bg-black text-white text-xs py-2 px-4 flex flex-col sm:flex-row items-center justify-center gap-2 text-center w-full">
      <span className="opacity-70">{t.storeUnavailable}</span>
      <span className="hidden sm:inline opacity-40">·</span>
      <a href="mailto:studiohamedouattarabf@gmail.com" className="underline underline-offset-2 hover:opacity-70 transition-opacity">
        {t.contactForAcquisitions}
      </a>
      <span className="hidden sm:inline opacity-40">·</span>
      <a href="https://wa.me/22666306363" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:opacity-70 transition-opacity">
        WhatsApp
      </a>
    </div>
  );
}
