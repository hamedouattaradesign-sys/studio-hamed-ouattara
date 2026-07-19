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
  contactStudioLabel:  string;
  contactOuagadougouLabel: string;
  contactAtlantaLabel: string;
  contactEmailLabel:   string;
  contactRepresentationLabel: string;
  contactMessageSection: string;
  formNameLabel:       string;
  formSubjectLabel:    string;
  formMessageLabel:    string;
  messageSentTitle:    string;
  messageSentDesc:     string;
  previous:            string;
  next:                string;
  viewAllSeries:       string;
  allRightsReserved:   string;
  emailStudio:         string;
  whatsappOptional:    string;
  acquisitionsLabel:   string;
  browseCollection:    string;

  enquireAbout:        string;
  acquireWork:         string;
  acquireDesc:         string;

  // ─── About page (contenu) ──────────────────────────────────────────────────
  statementLabel:      string;
  aboutQuote:          string;
  aboutBio1:           string;
  aboutBio2:           string;
  aboutBio3:           string;
  collectionsSectionLabel: string;
  worksInCollections:  string;
  cityLondon:          string;
  cityParis:           string;
  cityWeil:            string;
  cityNewYork:         string;
  cityDenver:          string;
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
    contactStudioLabel:  "Studio",
    contactOuagadougouLabel: "Ouagadougou",
    contactAtlantaLabel: "Atlanta",
    contactEmailLabel:   "Email",
    contactRepresentationLabel: "Representation",
    contactMessageSection: "Message",
    formNameLabel:       "Name",
    formSubjectLabel:    "Subject",
    formMessageLabel:    "Message",
    messageSentTitle:    "Message sent.",
    messageSentDesc:     "We will reply within 48 hours.",
    previous:            "Previous",
    next:                "Next",
    viewAllSeries:       "View All Series →",
    allRightsReserved:   "All rights reserved.",
    emailStudio:         "Email the Studio",
    whatsappOptional:    "WhatsApp (optional)",
    acquisitionsLabel:   "Acquisitions",
    browseCollection:    "Browse the collection online or contact the studio by email for acquisition inquiries, pricing, and availability.",
    enquireAbout:        "Enquire about this work",
    acquireWork:         "Acquire a Work",
    acquireDesc:         "For acquisition inquiries, email the studio — we respond within 48 hours. WhatsApp is available if needed.",
    // About page (contenu)
    statementLabel:      "Statement",
    aboutQuote:          "Transforming industrial matter into cultural memory.",
    aboutBio1:           "Hamed Ouattara is a Burkinabè artist and designer whose practice transforms reclaimed industrial oil drums into furniture and sculpture. His work explores the porous boundary between functional object and work of art, between African craft heritage and the contemporary language of design.",
    aboutBio2:           "His pieces have been exhibited at the Fondazione Giorgio Cini in Venice, at Friedman Benda Gallery in New York, and in numerous institutions across Africa and Europe. His works are part of the permanent collections of the Victoria and Albert Museum in London, the Centre Pompidou in Paris, the Vitra Design Museum, the Brooklyn Museum and the Denver Art Museum.",
    aboutBio3:           "Born in Burkina Faso, Ouattara works between Ouagadougou and the world's cultural capitals, bringing a singular perspective on the value of ordinary materials and their capacity to become carriers of collective memory.",
    collectionsSectionLabel: "Collections",
    worksInCollections:  "Works in Collections",
    cityLondon:          "London, United Kingdom",
    cityParis:           "Paris, France",
    cityWeil:            "Weil am Rhein, Germany",
    cityNewYork:         "New York, USA",
    cityDenver:          "Denver, USA",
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
    contactStudioLabel:  "Studio",
    contactOuagadougouLabel: "Ouagadougou",
    contactAtlantaLabel: "Atlanta",
    contactEmailLabel:   "Email",
    contactRepresentationLabel: "Représentation",
    contactMessageSection: "Message",
    formNameLabel:       "Nom",
    formSubjectLabel:    "Sujet",
    formMessageLabel:    "Message",
    messageSentTitle:    "Message envoyé.",
    messageSentDesc:     "Nous vous répondrons sous 48 heures.",
    previous:            "Précédent",
    next:                "Suivant",
    viewAllSeries:       "Toutes les séries →",
    allRightsReserved:   "Tous droits réservés.",
    emailStudio:         "Écrire au studio",
    whatsappOptional:    "WhatsApp (optionnel)",
    acquisitionsLabel:   "Acquisitions",
    browseCollection:    "Parcourez la collection en ligne ou contactez le studio par email pour les acquisitions, tarifs et disponibilités.",
    enquireAbout:        "Demande sur cette oeuvre",
    acquireWork:         "Acquérir une Oeuvre",
    acquireDesc:         "Pour toute demande d'acquisition, écrivez au studio par email — réponse sous 48 h. WhatsApp disponible si besoin.",
    // About page (contenu)
    statementLabel:      "Déclaration",
    aboutQuote:          "Transformer la matière industrielle en mémoire culturelle.",
    aboutBio1:           "Hamed Ouattara est un artiste designer burkinabè dont la pratique transforme des fûts industriels recyclés en mobilier et en sculpture. Son travail explore la frontière poreuse entre objet utilitaire et œuvre d'art, entre héritage artisanal africain et langage contemporain du design.",
    aboutBio2:           "Ses pièces ont été exposées à la Fondation Giorgio Cini à Venise, à la galerie Friedman Benda à New York, et dans de nombreuses institutions à travers l'Afrique et l'Europe. Ses œuvres font partie des collections permanentes du Victoria and Albert Museum de Londres, du Centre Pompidou de Paris, du Vitra Design Museum, du Brooklyn Museum et du Denver Art Museum.",
    aboutBio3:           "Né au Burkina Faso, Ouattara travaille entre Ouagadougou et les capitales culturelles mondiales, portant un regard singulier sur la valeur des matériaux ordinaires et leur capacité à devenir porteurs de mémoire collective.",
    collectionsSectionLabel: "Collections",
    worksInCollections:  "Œuvres en collections",
    cityLondon:          "Londres, Royaume-Uni",
    cityParis:           "Paris, France",
    cityWeil:            "Weil am Rhein, Allemagne",
    cityNewYork:         "New York, États-Unis",
    cityDenver:          "Denver, États-Unis",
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
