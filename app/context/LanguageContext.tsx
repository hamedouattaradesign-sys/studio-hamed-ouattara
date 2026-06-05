"use client";

import { createContext, useContext, useState } from "react";

export type Lang = "EN" | "FR";

export type Translations = {
  // ─── Nav ──────────────────────────────────────────────────────────────────
  home:                string;
  works:               string;
  about:               string;
  press:               string;
  contact:             string;
  shop:                string;

  // ─── Home — hero ──────────────────────────────────────────────────────────
  heroEyebrow:         string;
  heroRole:            string;
  heroDesc:            string;
  discoverWorks:       string;
  collectionsLabel:    string;

  // ─── Home — works section ─────────────────────────────────────────────────
  portfolioLabel:      string;
  worksTitle:          string;
  worksSubtitle:       string;
  viewAllWorks:        string;
  acquire:             string;

  // ─── Home — exhibition banner ─────────────────────────────────────────────
  currentExhibition:   string;
  learnMore:           string;

  // ─── Home — about strip ───────────────────────────────────────────────────
  biographyLabel:      string;
  fullBio:             string;

  // ─── Home — press grid ────────────────────────────────────────────────────
  recognitionLabel:    string;
  pressAndInstitutions: string;

  // ─── Works page ───────────────────────────────────────────────────────────
  worksPageEyebrow:    string;
  worksPageCount:      string;
  bolibanaLabel:       string;
  bolibanaDesc:        string;
  furnitureLabel:      string;
  furnitureDesc:       string;
  canvasLabel:         string;
  canvasDesc:          string;
  enquiriesLabel:      string;
  enquiriesDesc:       string;
  contactStudio:       string;

  // ─── About page ───────────────────────────────────────────────────────────
  biographySectionLabel: string;
  biographyTitle:      string;
  permanentCollections: string;
  chronologyLabel:     string;
  timelineTitle:       string;
  atelierLabel:        string;
  studioTitle:         string;
  futureVisionLabel:   string;
  discoverVision:      string;

  // ─── Press page ───────────────────────────────────────────────────────────
  pressTitleMain:      string;
  pressTitleItalic:    string;
  pressPageDesc:       string;
  showingLabel:        string;
  records:             string;
  mediaResourcesLabel: string;
  pressKitMain:        string;
  pressKitItalic:      string;
  readMore:            string;

  // ─── Contact page ─────────────────────────────────────────────────────────
  contactTitleMain:    string;
  contactTitleItalic:  string;
  contactDesc:         string;
  responseTimeLabel:   string;
  responseTimeDesc:    string;
  formTitleMain:       string;
  formTitleItalic:     string;
  sendMessage:         string;
  whereToFindUs:       string;
  locationsTitle:      string;

  // ─── Store unavailable banner ──────────────────────────────────────────────
  storeUnavailable:    string;
  contactForAcquisitions: string;
  enquireAbout:        string;
  acquireWork:         string;
  acquireDesc:         string;
};

const T: Record<Lang, Translations> = {
  EN: {
    // Nav
    home:                "Home",
    works:               "Artwork",
    about:               "About",
    press:               "Press",
    contact:             "Contact",
    shop:                "Shop",
    // Hero
    heroEyebrow:         "Ouagadougou · Atlanta · World",
    heroRole:            "Multidisciplinary Artist & Designer · Burkina Faso",
    heroDesc:            "Working from Ouagadougou, Hamed Ouattara upcycles discarded oil drums into Afrofuturist sculptural furniture — forms that carry the geometric memory of Sudano-Sahelian architecture into the present. Each object is produced with a team of fifteen local artisans, bridging ancestral craft and contemporary art.",
    discoverWorks:       "Discover Works",
    collectionsLabel:    "Institutional Collections",
    // Works section
    portfolioLabel:      "Portfolio",
    worksTitle:          "Selected Works",
    worksSubtitle:       "Upcycled industrial objects as cultural form",
    viewAllWorks:        "View All Works ↗",
    acquire:             "Acquire",
    // Exhibition
    currentExhibition:   "Current Exhibition",
    learnMore:           "Learn more",
    // About strip
    biographyLabel:      "Biography",
    fullBio:             "Full Biography →",
    // Press grid
    recognitionLabel:    "Recognition",
    pressAndInstitutions: "Press & Institutions",
    // Works page
    worksPageEyebrow:    "Studio Hamed Ouattara · Works",
    worksPageCount:      "19 works across 3 collections",
    bolibanaLabel:       "Bolibana Collection",
    bolibanaDesc:        "Ouattara's most celebrated body of work — sculptural cabinets handcrafted from reclaimed oil drum sheets. Presented at Friedman Benda Gallery, New York, 2023.",
    furnitureLabel:      "Furniture & Sculptures",
    furnitureDesc:       "Functional sculptures for interior spaces — chairs, cabinets, and objects constructed from upcycled oil drums and reclaimed steel.",
    canvasLabel:         "Works on Canvas",
    canvasDesc:          "Large-format paintings exploring the intersection of Afrofuturism, urban memory, and the symbolic geometry of the Sahel.",
    enquiriesLabel:      "Enquiries",
    enquiriesDesc:       "For acquisition, institutional loans, or studio visits, please get in touch.",
    contactStudio:       "Contact the Studio",
    // About page
    biographySectionLabel: "The Artist",
    biographyTitle:      "The Artist & His Practice",
    permanentCollections: "Permanent Collections",
    chronologyLabel:     "Chronology",
    timelineTitle:       "Key Milestones",
    atelierLabel:        "The Atelier",
    studioTitle:         "Studio SHO — Ouagadougou",
    futureVisionLabel:   "Future Vision",
    discoverVision:      "Discover the Vision ↗",
    // Press page
    pressTitleMain:      "Press &",
    pressTitleItalic:    "Recognition",
    pressPageDesc:       "Publications, institutional acquisitions, exhibitions and awards — a record of international recognition spanning two decades of practice rooted in Ouagadougou, Burkina Faso.",
    showingLabel:        "Showing",
    records:             "records",
    mediaResourcesLabel: "Media Resources",
    pressKitMain:        "Press Kit &",
    pressKitItalic:      "Media Assets",
    readMore:            "Read more ↗",
    // Contact page
    contactTitleMain:    "Get in",
    contactTitleItalic:  "Touch",
    contactDesc:         "For acquisition inquiries, institutional collaborations, press requests, or any question about the work — the studio team is available from Ouagadougou and Atlanta.",
    responseTimeLabel:   "Response time",
    responseTimeDesc:    "We respond to all inquiries within 48 hours.",
    formTitleMain:       "Let's start a",
    formTitleItalic:     "conversation",
    sendMessage:         "Send Message",
    whereToFindUs:       "Where to find us",
    locationsTitle:      "Locations",
    // Store unavailable banner
    storeUnavailable:    "Online store temporarily unavailable.",
    contactForAcquisitions: "Contact the studio directly for acquisitions.",
    enquireAbout:        "Enquire about this work",
    acquireWork:         "Acquire a Work",
    acquireDesc:         "For acquisition inquiries, contact the studio directly by email or WhatsApp.",
  },

  FR: {
    // Nav
    home:                "Accueil",
    works:               "Œuvres",
    about:               "À propos",
    press:               "Presse",
    contact:             "Contact",
    shop:                "Boutique",
    // Hero
    heroEyebrow:         "Ouagadougou · Atlanta · Monde",
    heroRole:            "Artiste Designer Pluridisciplinaire · Burkina Faso",
    heroDesc:            "Depuis Ouagadougou, Hamed Ouattara transforme des fûts de pétrole industriels en mobilier sculptural afrofuturiste — des formes qui portent la mémoire géométrique de l'architecture soudano-sahélienne dans le présent. Chaque objet est produit avec une équipe de quinze artisans locaux, alliant savoir-faire ancestral et art contemporain.",
    discoverWorks:       "Découvrir les œuvres",
    collectionsLabel:    "Collections Permanentes",
    // Works section
    portfolioLabel:      "Portfolio",
    worksTitle:          "Œuvres Sélectionnées",
    worksSubtitle:       "Objets industriels recyclés comme forme culturelle",
    viewAllWorks:        "Toutes les œuvres ↗",
    acquire:             "Acquérir",
    // Exhibition
    currentExhibition:   "Exposition en cours",
    learnMore:           "En savoir plus",
    // About strip
    biographyLabel:      "Biographie",
    fullBio:             "Biographie complète →",
    // Press grid
    recognitionLabel:    "Reconnaissance",
    pressAndInstitutions: "Presse & Institutions",
    // Works page
    worksPageEyebrow:    "Studio Hamed Ouattara · Œuvres",
    worksPageCount:      "19 œuvres · 3 collections",
    bolibanaLabel:       "Collection Bolibana",
    bolibanaDesc:        "Le corpus d'œuvres le plus célébré d'Ouattara — des armoires sculpturales façonnées à la main à partir de tôles de fûts récupérés. Présenté à la Friedman Benda Gallery, New York, 2023.",
    furnitureLabel:      "Mobilier & Sculptures",
    furnitureDesc:       "Sculptures fonctionnelles pour espaces intérieurs — chaises, armoires et objets construits à partir de fûts recyclés et d'acier récupéré.",
    canvasLabel:         "Œuvres sur Toile",
    canvasDesc:          "Peintures grand format explorant l'intersection entre l'afrofuturisme, la mémoire urbaine et la géométrie symbolique du Sahel.",
    enquiriesLabel:      "Renseignements",
    enquiriesDesc:       "Pour une acquisition, un prêt institutionnel ou une visite d'atelier, contactez-nous.",
    contactStudio:       "Contacter le Studio",
    // About page
    biographySectionLabel: "L'Artiste",
    biographyTitle:      "L'Artiste & Sa Pratique",
    permanentCollections: "Collections Permanentes",
    chronologyLabel:     "Chronologie",
    timelineTitle:       "Étapes Clés",
    atelierLabel:        "L'Atelier",
    studioTitle:         "Studio SHO — Ouagadougou",
    futureVisionLabel:   "Vision Future",
    discoverVision:      "Découvrir la vision ↗",
    // Press page
    pressTitleMain:      "Presse &",
    pressTitleItalic:    "Reconnaissance",
    pressPageDesc:       "Publications, acquisitions institutionnelles, expositions et distinctions — un bilan de reconnaissance internationale sur deux décennies de pratique enracinée à Ouagadougou, Burkina Faso.",
    showingLabel:        "Affichage",
    records:             "entrées",
    mediaResourcesLabel: "Ressources Médias",
    pressKitMain:        "Dossier de Presse &",
    pressKitItalic:      "Ressources Médias",
    readMore:            "Lire la suite ↗",
    // Contact page
    contactTitleMain:    "Nous",
    contactTitleItalic:  "Contacter",
    contactDesc:         "Pour les demandes d'acquisition, les collaborations institutionnelles, les demandes de presse ou toute question sur l'œuvre — l'équipe du studio est disponible depuis Ouagadougou et Atlanta.",
    responseTimeLabel:   "Délai de réponse",
    responseTimeDesc:    "Nous répondons à toutes les demandes sous 48 heures.",
    formTitleMain:       "Commençons une",
    formTitleItalic:     "conversation",
    sendMessage:         "Envoyer",
    whereToFindUs:       "Où nous trouver",
    locationsTitle:      "Adresses",
    // Store unavailable banner
    storeUnavailable:    "Boutique en ligne temporairement indisponible.",
    contactForAcquisitions: "Contactez le studio directement pour les acquisitions.",
    enquireAbout:        "Demande sur cette oeuvre",
    acquireWork:         "Acquérir une Oeuvre",
    acquireDesc:         "Pour toute demande d'acquisition, contactez le studio par email ou WhatsApp.",
  },
};

type LanguageContextType = {
  lang:    Lang;
  setLang: (l: Lang) => void;
  t:       Translations;
};

const LanguageContext = createContext<LanguageContextType>({
  lang:    "EN",
  setLang: () => {},
  t:       T.EN,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("EN");
  return (
    <LanguageContext.Provider value={{ lang, setLang, t: T[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
