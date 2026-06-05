import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import StoreBanner from "@/app/components/StoreBanner";
import Footer from "@/app/components/Footer";
import { LanguageProvider } from "@/app/context/LanguageContext";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Hamed Ouattara — Multidisciplinary Artist & Designer | Friedman Benda",
  description: "Official website of Hamed Ouattara, multidisciplinary artist and designer. Works in the permanent collections of the V&A Museum, Centre Pompidou, Vitra Design Museum, Brooklyn Museum and Denver Art Museum. Represented by Friedman Benda, New York.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider>
          <StoreBanner />
          <Nav />
          <div className="pt-8">{children}</div>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
