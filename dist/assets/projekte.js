// Redaktion: Ein Eintrag pro Projekt. Die Schlüssel entsprechen den Optionen im Konfigurator.
// styles und rooms steuern die Zuordnung; materials und extras bestimmen die Reihenfolge.
// Fotos können als NR-Medienpfade, vollständige HTTPS-URLs oder lokale assets/-Pfade eingetragen werden.
const referenceRules = {
  limit: 3,
  weights: { material: 6, extra: 2 }
};

// Kuratierte Kombinationen haben Vorrang und verwenden die Reihenfolge der Referenzen.
// photos überschreibt optional die Projektfotos nur für diese Kombination.
const curatedCombinations = [
  {
    style: 'dunkel', room: 'island', material: 'keramik',
    references: [{
      project: 'kueche-schwaebisch-hall-preisgekroente-schwarze-traumkueche',
      photos: ['4eafc620f4-1770297309/img-nr-kuechen-108-01.jpg', '1d0bc884ec-1770297309/img-nr-kuechen-108-03.jpg']
    }]
  },
  {
    style: 'holz', room: 'u', material: 'keramik',
    references: [{ project: 'warme-natuerlichkeit-trifft-auf-moderne-eleganz' }]
  }
];

const projectLibrary = [
  {
    slug: 'kueche-schwaebisch-hall-eichenholz-greige-fronten',
    title: 'Eiche und Greige mit Dekton',
    location: 'Schwäbisch Hall · 13 m² · NR Küchen Showroom',
    budget: '20.000–30.000 €',
    feature: 'Grifflose Fronten und ein Küchenblock mit Dekton Danae.',
    styles: ['holz', 'hell'], rooms: ['island'], materials: ['keramik'], extras: ['grifflos'],
    photos: ['5022565ec0-1770295306/img-nr-kuechen-106-01.jpg', '461bfbb252-1770295305/img-nr-kuechen-106-03.jpg']
  },
  {
    slug: 'kueche-aalen-modern-platte-birkenschichtholz',
    title: 'Familienküche mit Birkenmultiplex',
    location: 'Aalen · 15 m²',
    budget: '20.000–30.000 €',
    feature: 'Die geölte Schichtkante der Arbeitsplatte bleibt sichtbar.',
    styles: ['hell'], rooms: ['l', 'island'], materials: ['multiplex'], extras: ['muldenluefter'],
    photos: ['68ee678fc8-1720619114/img-nr-kuechen-072-01%402x.jpg', 'b5c025eb6d-1720619114/img-nr-kuechen-072-03%402x.jpg']
  },
  {
    slug: 'kueche-schwaebisch-hall-kochinsel-mit-granit-arbeitsplatte',
    title: 'Granitinsel mit Sitzbank',
    location: 'Schwäbisch Hall · 25 m²',
    budget: '35.000–45.000 €',
    feature: 'Granit, helle Fronten und eine integrierte Sitzbank am Küchenblock.',
    styles: ['holz', 'rahmen'], rooms: ['island'], materials: ['stein'], extras: ['muldenluefter'],
    photos: ['0a698ed45a-1720619127/img-nr-kuechen-001-01%402x.jpg', '0fd2441682-1720619127/img-nr-kuechen-001-03%402x.jpg']
  },
  {
    slug: 'kueche-schwaebisch-hall-weiss-versteckte-tuer-speisekammer-besteckschublade-system',
    title: 'Weiße U-Küche mit Bestecksystem',
    location: 'Schwäbisch Hall · 9 m²',
    budget: '25.000–35.000 €',
    feature: 'Ein kombinierbares Bestecksystem und eine versteckte Tür zur Speisekammer.',
    styles: ['hell', 'rahmen'], rooms: ['u'], extras: ['speisekammertuer'],
    photos: ['5a2d57aec5-1720619128/img-nr-kuechen-042-01%402x.jpg', '295979845f-1720619128/img-nr-kuechen-042-04%402x.jpg']
  },
  {
    slug: 'kueche-schwaebisch-hall-weiss-designkueche-dunkle-kuecheninsel',
    title: 'Weiße Küche mit dunkler Insel',
    location: 'Schwäbisch Hall · 17 m²',
    budget: '20.000–30.000 €',
    feature: 'Eine dunkle Insel mit kleinem Tresen trifft auf deckenhohe Schränke.',
    styles: ['hell'], rooms: ['island'], extras: ['deckenhohe-schraenke', 'muldenluefter'],
    photos: ['e6fbdd62ba-1720619122/img-nr-kuechen-016-01%402x.jpg', '15d32d294d-1720619122/img-nr-kuechen-016-03%402x.jpg']
  },
  {
    slug: "warme-natuerlichkeit-trifft-auf-moderne-eleganz",
    title: "Nussbaum und Dekton in Mainhardt",
    location: "Mainhardt",
    budget: "30.000–40.000 €",
    feature: "Nussbaumfurnier, Angoragrau und eine schwebende Arbeitsplatte aus Dekton Sabbia.",
    styles: ["holz", "rahmen"],
    rooms: ["u"],
    materials: ["keramik"],
    extras: ["griffvarianten", "licht", "muldenluefter"],
    photos: ["3c410aacf0-1793874673/nr_053.jpg", "d15a7eec46-1793874695/nr_057.jpg"],
  },
  {
    slug: "kueche-heilbronn-modern-gruene-fronten-fenix",
    title: "U-Küche in Dunkelgrün und Grau",
    location: "Heilbronn",
    budget: "40.000–50.000 €",
    feature: "Matte FENIX-Fronten und massive Schubkästen aus gezinkter Eiche.",
    styles: ["dunkel", "rahmen"],
    rooms: ["u"],
    photos: ["1e470fb094-1720619127/img-nr-kuechen-054-01%402x.jpg", "212c511842-1720619127/img-nr-kuechen-054-03%402x.jpg"],
  },
  {
    slug: "kueche-schwaebisch-hall-schwarz-massivholz-dekton",
    title: "Mattschwarze L-Küche mit Eiche",
    location: "Schwäbisch Hall",
    budget: "35.000–45.000 €",
    feature: "Mattschwarze Fronten treffen auf einen Thekenblock aus massiver Eiche.",
    styles: ["dunkel", "holz"],
    rooms: ["l", "island"],
    extras: ["deckenhohe-schraenke", "muldenluefter", "speisekammertuer"],
    photos: ["967c25d3d2-1720619107/img-nr-kuechen-080-01%402x.jpg", "5c1b5ce6e2-1720619107/img-nr-kuechen-080-03%402x.jpg"],
  },
  {
    slug: "kueche-schwaebisch-gmuend-familie-design-platz",
    title: "L-Küche mit massiven Eichenfronten",
    location: "Schwäbisch Gmünd",
    budget: "25.000–35.000 €",
    feature: "Eine Küche im L-Format mit freistehenden Hochschränken und massiven Eichenfronten.",
    styles: ["holz"],
    rooms: ["l"],
    photos: ["c1939228f6-1720619115/img-nr-kuechen-078-04%402x.jpg", "1b7bce734a-1720619115/img-nr-kuechen-078-03%402x.jpg"],
  },
  {
    slug: "kueche-aalen-schwarzgrau-pflanzenelement",
    title: "Schwarzgraue Zeile mit Granitinsel",
    location: "Aalen",
    budget: "30.000–40.000 €",
    feature: "Schwarzgraue Fronten, Granit Nero Assoluto und ein integriertes Pflanzenelement.",
    styles: ["dunkel"],
    rooms: ["line", "island"],
    materials: ["stein"],
    photos: ["d92580b080-1720619112/img-nr-kuechen-070-01%402x.jpg", "cd12155f3a-1720619112/img-nr-kuechen-070-03%402x.jpg"],
  },
  {
    slug: "kueche-schwaebisch-hall-nr-showroom-schwarz-echtholzelemente",
    title: "Mattschwarze Showroom-Küche",
    location: "Schwäbisch Hall · NR Küchen Showroom",
    budget: "40.000–50.000 €",
    feature: "Beleuchtete Echtholz-Einsätze, Keramik von SapienStone und ein BORA-Kochfeld.",
    styles: ["dunkel"],
    rooms: ["line", "island"],
    extras: ["licht", "muldenluefter"],
    photos: ["8607fe387b-1720619117/img-nr-kuechen-006-01%402x.jpg", "e821b97a23-1720619117/img-nr-kuechen-006-03%402x.jpg"],
  },
  {
    slug: "kueche-schwaebisch-hall-matt-grau-nussbaum-massivholz",
    title: "Graphitgraue Zeile mit Nussbaum",
    location: "Schwäbisch Hall",
    budget: "20.000–30.000 €",
    feature: "Grifflose Fronten in Graphitgrau und ein Tresen mit Nussbaum-Massivholz.",
    styles: ["dunkel", "holz"],
    rooms: ["line", "island"],
    extras: ["licht"],
    photos: ["26d65ff12f-1720619116/img-nr-kuechen-008-01%402x.jpg", "9439860b8d-1720619116/img-nr-kuechen-008-03%402x.jpg"],
  },
  {
    slug: "kueche-schwaebisch-hall-preisgekroente-schwarze-traumkueche",
    title: "Schwarze Architekturküche mit Dekton",
    location: "Kochertal",
    budget: "45.000–60.000 €",
    feature: "Tiefschwarze Fronten und ein massiver Küchenblock aus Dekton Sirius.",
    styles: ["dunkel"],
    rooms: ["island"],
    materials: ["keramik"],
    extras: ["grifflos"],
    photos: ["4eafc620f4-1770297309/img-nr-kuechen-108-01.jpg", "1d0bc884ec-1770297309/img-nr-kuechen-108-03.jpg"],
  }
];

