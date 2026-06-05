"use client";

import { useState } from "react";
import { useLanguage } from "@/app/context/LanguageContext";

export default function ContactPage() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <div style={{ height: 72 }} />

      {/* PAGE TITLE */}
      <header className="px-[60px] pb-6 border-b border-[#d4c9bb] max-md:px-8 max-sm:px-5" style={{ background: "#F5F0E8" }}>
        <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(64px, 10vw, 160px)", fontWeight: 300, letterSpacing: ".02em", textTransform: "uppercase", lineHeight: 0.9, color: "#1a1a1a" }}>
          Contact
        </h1>
      </header>

      <main style={{ background: "#F5F0E8" }}>
        <div className="grid grid-cols-1 md:grid-cols-2 border-b border-[#d4c9bb]">

          {/* LEFT — Info */}
          <div className="px-[60px] py-20 border-b md:border-b-0 md:border-r border-[#d4c9bb] max-md:px-8 max-sm:px-5">
            <span className="text-[10px] tracking-[.18em] uppercase text-[#B8860B] mb-10 block font-sans">Studio</span>

            <div className="mb-10">
              <p className="text-[10px] tracking-[.14em] uppercase text-[#7a736b] mb-3 font-sans">Ouagadougou</p>
              <p className="text-[15px] leading-[1.7] text-[#1a1a1a]" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
                Secteur 49, Karpala<br />
                01 BP 3843 OUAGA 01<br />
                Burkina Faso
              </p>
              <p className="mt-3 text-[13px] text-[#7a736b]">+226 66 30 63 63</p>
            </div>

            <div className="mb-10">
              <p className="text-[10px] tracking-[.14em] uppercase text-[#7a736b] mb-3 font-sans">Atlanta</p>
              <p className="text-[13px] text-[#7a736b]">+1 646 393 6511</p>
            </div>

            <div className="mb-10">
              <p className="text-[10px] tracking-[.14em] uppercase text-[#7a736b] mb-3 font-sans">Email</p>
              <a href="mailto:studiohamedouattarabf@gmail.com" className="text-[15px] text-[#1a1a1a] hover:text-[#B8860B] transition-colors" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
                studiohamedouattarabf@gmail.com
              </a>
            </div>

            <div>
              <p className="text-[10px] tracking-[.14em] uppercase text-[#7a736b] mb-3 font-sans">Représentation</p>
              <p className="text-[15px] text-[#1a1a1a]" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
                Friedman Benda Gallery<br />
                515 West 26th Street<br />
                New York, NY 10001
              </p>
            </div>
          </div>

          {/* RIGHT — Form */}
          <div className="px-[60px] py-20 max-md:px-8 max-sm:px-5">
            <span className="text-[10px] tracking-[.18em] uppercase text-[#B8860B] mb-10 block font-sans">Message</span>

            {sent ? (
              <div className="flex flex-col items-start gap-4">
                <p style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(24px, 3vw, 40px)", fontWeight: 300, fontStyle: "italic", color: "#1a1a1a" }}>
                  Message envoyé.
                </p>
                <p className="text-[13px] text-[#7a736b]">Nous vous répondrons dans les plus brefs délais.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="flex flex-col gap-6">
                {[
                  { name: "name", label: "Nom", type: "text" },
                  { name: "email", label: "Email", type: "email" },
                  { name: "subject", label: "Sujet", type: "text" },
                ].map(({ name, label, type }) => (
                  <div key={name} className="flex flex-col gap-2">
                    <label className="text-[10px] tracking-[.14em] uppercase text-[#7a736b] font-sans">{label}</label>
                    <input
                      type={type}
                      name={name}
                      value={form[name as keyof typeof form]}
                      onChange={handle}
                      required
                      className="bg-transparent border-b border-[#d4c9bb] pb-2 text-[15px] text-[#1a1a1a] outline-none focus:border-[#B8860B] transition-colors"
                      style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                    />
                  </div>
                ))}

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] tracking-[.14em] uppercase text-[#7a736b] font-sans">Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handle}
                    required
                    rows={6}
                    className="bg-transparent border-b border-[#d4c9bb] pb-2 text-[15px] text-[#1a1a1a] outline-none focus:border-[#B8860B] transition-colors resize-none"
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                  />
                </div>

                <button
                  type="submit"
                  className="self-start mt-2 px-8 py-3 text-[11px] tracking-[.2em] uppercase text-black font-sans transition-colors hover:bg-yellow-600"
                  style={{ background: "#B8860B" }}
                >
                  Envoyer
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      {/* ACQUIRE A WORK */}
      <section style={{ background: "#1a1a1a" }} className="px-[60px] py-16 max-md:px-8 max-sm:px-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <span className="text-[10px] tracking-[.18em] uppercase text-[#B8860B] mb-4 block font-sans">Acquisitions</span>
            <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(28px, 4vw, 56px)", fontWeight: 300, color: "#ffffff", lineHeight: 1.1 }}>Acquire a Work</h2>
            <p className="mt-4 text-[13px] text-[#a09a90] max-w-md leading-relaxed">The commercial store is temporarily unavailable. Contact the studio directly for acquisition inquiries, pricing, and availability.</p>
          </div>
          <div className="flex flex-col gap-4">
            <a href="mailto:studiohamedouattarabf@gmail.com?subject=Acquisition Enquiry" className="inline-flex items-center gap-3 px-8 py-4 text-[11px] tracking-[.2em] uppercase font-sans text-black transition-colors hover:opacity-90" style={{ background: "#B8860B" }}>Email the Studio</a>
            <a href="https://wa.me/22666306363" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-8 py-4 text-[11px] tracking-[.2em] uppercase font-sans text-white border border-[#a09a90] transition-colors hover:border-[#B8860B] hover:text-[#B8860B]">WhatsApp</a>
            <a href="https://www.friedmanbenda.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-8 py-4 text-[11px] tracking-[.2em] uppercase font-sans text-[#a09a90] border border-[#3a3a3a] transition-colors hover:border-[#B8860B] hover:text-[#B8860B]">Friedman Benda Gallery</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
    </>
  );
}
