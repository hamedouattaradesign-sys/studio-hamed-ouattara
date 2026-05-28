import os

# ── about/page.tsx ──────────────────────────────────────────────────────────
f = 'app/about/page.tsx'
p = open(f).read()
p = p.replace(
    '  { year: "2023", event: "Bolibana \u2014 Friedman Benda Gallery, New York" },\n  { year: "2026"',
    '  { year: "2023", event: "Bolibana \u2014 Friedman Benda Gallery, New York" },\n  { year: "2024", event: "Acquisition, Centre Pompidou, Paris" },\n  { year: "2026"'
)
p = p.replace(
    'href="https://studiohamedouattara.com"',
    'href="https://studiohamedouattara.com/pages/a-vision-born-from-the-heart-of-faso"'
)
open(f,'w').write(p)
print("about OK")

# ── press/page.tsx ───────────────────────────────────────────────────────────
f = 'app/press/page.tsx'
p = open(f).read()

p = p.replace('brooklynmuseum.org/exhibitions/breaking_the_mold','brooklynmuseum.org/nl-NL/objects/225771')
p = p.replace('href:        "https://design-milk.com"','href:        "https://design-milk.com/hamed-ouattaras-bolibana-reimagines-disposability-possibility/"')
p = p.replace('friedmanbenda.com/artists/hamed-ouattara/','friedmanbenda.com/exhibitions/hamed-ouattara-bolibana/')
p = p.replace('https://www.akaa-paris.com','https://paris-art.com/cheick-diallo-hamed-ouattara-carreau-du-temple-akaa-2019-also-known-as-africa/')
p = p.replace('https://www.designmiami.com','https://www.designindaba.com/articles/creative-work/southern-guild-design-miamibasel-2015')
p = p.replace('year:        "2026",\n    source:      "Art Daily"','year:        "2023",\n    source:      "Art Daily"')
p = p.replace('year:        "2022",\n    source:      "Centre Pompidou"','year:        "2024",\n    source:      "Centre Pompidou"')
p = p.replace('href:        "https://www.centrepompidou.fr"','href:        "https://www.centrepompidou.fr/fr/recherche/oeuvres?secteurCollection%5B%5D=Design&display=Grid"')
p = p.replace(
    'title:       "Hamed Ouattara: Turning Oil Drums into Cultural Memory",\n    description: "A feature on Ouattara\'s practice and the forthcoming COME BACK exhibition at the Mus\u00e9e National du Burkina Faso, tracing his method of material reclamation and its political dimensions."',
    'title:       "Multidisciplinary artist Hamed Ouattara now on view at Friedman Benda",\n    description: "A feature on Ouattara\'s inaugural New York solo exhibition at Friedman Benda Gallery, presenting the complete Bolibana series and tracing his method of material reclamation."'
)

NEW_PRESS = """,
  {
    category:    "Press",
    year:        "2026",
    source:      "Lefaso.net",
    location:    "Burkina Faso",
    title:       "Art et diaspora : L\'exposition Come-Back s\'ouvre au public a Ouagadougou",
    description: "Coverage of the COME BACK exhibition opening at the Musee National du Burkina Faso, bringing together Ouattara and fellow Burkinabe artists in a landmark show under ministerial patronage.",
    href:        "https://lefaso.net/spip.php?article145938",
  },
  {
    category:    "Press",
    year:        "2023",
    source:      "Architectural Digest",
    location:    "International",
    title:       "Forge Ahead: Burkinabe Artist Hamed Ouattara Upcycles an Unlikely Material to Spotlight Vernacular Traditions",
    description: "Architectural Digest profiles Ouattara's practice, focusing on his transformation of industrial oil drums into furniture referencing Sudano-Sahelian architectural heritage.",
    href:        "https://friedmanbenda.com/press/forge-ahead-burkinabe-artist-hamed-ouattara-upcycles-an-unlikely-material-to-spotlight-vernacular-traditions-architectural-digest",
  },
  {
    category:    "Press",
    year:        "2023",
    source:      "Stir World",
    location:    "International",
    title:       "An exhibition in Togo amplifies the regional traditions and design voices of West Africa",
    description: "Stir World features Ouattara's work alongside West African designers in an exhibition foregrounding regional craft traditions and contemporary design voices.",
    href:        "https://stirworld.com/see-features-an-exhibition-in-togo-amplifies-the-regional-traditions-and-design-voices-of-west-africa",
  }"""

DAKAR = """  {
    category:    "Exhibitions",
    year:        "2024",
    source:      "Biennale de Dakar",
    location:    "Dakar, Senegal",
    title:       "Hamed Ouattara - Selection Design, Biennale de Dakar",
    description: "Ouattara selected for the Design category of the Dakar Biennale 2024, representing Burkina Faso in one of Africa's most significant contemporary art and design platforms.",
    href:        "https://biennaledakar.org/2024/06/26/hamed-ouattara-burkina-faso/",
  },
  """

ANCHOR = 'description: "A profile of Ouattara\'s practice for Creative Review, focusing on the relationship between material choice, geopolitical critique, and the aesthetics of reclamation.",\n  },'
p = p.replace(ANCHOR, ANCHOR + NEW_PRESS + '\n\n  // \u2500\u2500 Exhibitions extra\n')

p = p.replace(
    '  {\n    category:    "Exhibitions",\n    year:        "2014",\n    source:      "Maison & Objet"',
    DAKAR + '{\n    category:    "Exhibitions",\n    year:        "2014",\n    source:      "Maison & Objet"'
)

open(f,'w').write(p)
print("press OK")
print("DONE - run: git add app/about/page.tsx app/press/page.tsx && git commit -m 'fix: corrections liens dates nouvelles cartes' && git push")
