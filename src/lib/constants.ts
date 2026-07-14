export const SITE = {
  name: "CardSeason",
  tagline: "Il profilo che i club aprono.",
  description:
    "Card atleta e player page per cestisti. Crea il tuo profilo, condividilo con club e scout e costruisci visibilità durante la stagione.",
  url: "https://cardseason.katahero.com",
  host: "cardseason.katahero.com",
  email: "ciao@cardseason.it",
} as const;

export const HERO = {
  eyebrow: "Basket · Card + Player page",
  headline: ["Il profilo", "che i club aprono."],
  subheadline:
    "Card atleta e player page in un solo link. Mandala a scout, società e agenzie — senza PDF, senza caos.",
  cta: "Crea la tua card",
  ctaSecondary: "Vedi esempio player page",
  priceLine: "Paghi solo quando card e player page sono pronte.",
} as const;

export const EXAMPLE_PLAYER = {
  name: "Ilario Simonetti",
  number: 7,
  role: "Ala piccola / SF",
  league: "Serie B · LNP",
  club: "Benacquista Assicurazioni Latina",
  birthYear: 2004,
  height: "200 cm",
  status: "Disponibile · progetti 26/27",
  url: "https://ilariosimonetti7.katahero.com",
  slug: "ilario-simonetti",
  stats: {
    ppg: 5.7,
    apg: 1.0,
    rpg: 1.8,
    threePt: 31.4,
    games: 21,
    mpg: 15.3,
    fg: 51.1,
    ft: 51.9,
  },
  pitch:
    "Ala 200 cm, classe 2004: segna sotto canestro con buone percentuali, usa il corpo sugli avversari alti. Porta punti dall'area, difesa fisica e circa un assist a partita.",
  highlights: [
    {
      date: "22 Feb 2026",
      type: "Gara",
      title: "6 punti vs Power Basket Nocera",
      description: "Serie B Girone B · 5 minuti in campo",
    },
    {
      date: "7 Feb 2026",
      type: "Prestazione",
      title: "6 pts · 4 rimb · 4 ast vs Pesaro",
      description: "Miglior uscita del mese · 23 minuti",
    },
    {
      date: "14 Mag 2026",
      type: "Mercato",
      title: "Disponibile per progetti 26/27",
      description: "Tryout, prestito, trasferimento · Italia centro-sud",
    },
  ],
} as const;

export type CardModel = "elite" | "legend";

export interface CardModelInfo {
  id: CardModel;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  image: string;
  accent: string;
  features: string[];
}

export function formatPrice(price: number): string {
  return price.toLocaleString("it-IT", {
    style: "currency",
    currency: "EUR",
  });
}

export const CARD_MODELS: CardModelInfo[] = [
  {
    id: "elite",
    name: "Elite",
    subtitle: "Card + Player page base",
    description:
      "Card metallica con stats LNP e biometria, più la player page con presentazione e URL dedicato. Aggiungi le sezioni che ti servono quando vuoi.",
    price: 9.99,
    image: "/cards/elite-card.png",
    accent: "#C0C0C0",
    features: [
      "Card atleta personalizzata in alta risolazione",
      "Player page con presentazione e URL dedicato",
      "Profilo base con dati, ruolo e biometria",
      "Sezioni extra attivabili a parte (+7,99 € cad.)",
    ],
  },
  {
    id: "legend",
    name: "Legend",
    subtitle: "Card premium + Player page base",
    description:
      "Card neon ad alto impatto con effetti glow e citazione personale, più player page con presentazione. Massimo impatto visivo, sezioni modulari.",
    price: 14.99,
    image: "/cards/legend-card.png",
    accent: "#00E5FF",
    features: [
      "Tutto il design Legend con effetti neon premium",
      "Player page con presentazione e URL dedicato",
      "Citazione, attributi e action shot sulla card",
      "Sezioni extra attivabili a parte (+7,99 € cad.)",
    ],
  },
];

export const FEATURES = [
  {
    title: "Prezzo base chiaro",
    description:
      "Elite o Legend includono card + player page con presentazione. Parti dal pacchetto base e costruisci il profilo che ti serve.",
    icon: "card" as const,
  },
  {
    title: "Sezioni modulari",
    description:
      "Pitch scout, highlights, gallery, status mercato e altre 5 sezioni — attivabili singolarmente a 7,99 € ciascuna.",
    icon: "page" as const,
  },
  {
    title: "Paghi solo ciò che usi",
    description:
      "Non serve comprare tutto subito. Aggiungi percorso sportivo, fit tecnico, blog o contatti quando ne hai bisogno.",
    icon: "timeline" as const,
  },
  {
    title: "Pronta per lo scouting",
    description:
      "URL dedicato, SEO ottimizzato, condivisibile su WhatsApp, Instagram e email. Visibilità massima nel mercato.",
    icon: "share" as const,
  },
];

export const STEPS = [
  {
    step: "01",
    title: "Scegli il modello",
    description:
      "Elite o Legend — due stili pensati per il basket italiano, dal vivaio alla Serie B.",
  },
  {
    step: "02",
    title: "Personalizza",
    description:
      "Numero di maglia, club, stats e foto. Scegli le sezioni extra da aggiungere alla player page.",
  },
  {
    step: "03",
    title: "Pubblica e condividi",
    description:
      "Attiva la player page e aggiungi nuove sezioni in qualsiasi momento durante la stagione.",
  },
];

export const FAQ_ITEMS = [
  {
    question: "Cosa include il prezzo base?",
    answer:
      "Elite (9,99 €) e Legend (14,99 €) includono la card atleta e la player page con presentazione — profilo, dati e URL dedicato. Le sezioni avanzate si aggiungono separatamente a 7,99 € ciascuna.",
  },
  {
    question: "Come funziona l'acquisto?",
    answer:
      "Compili il form con i tuoi dati e invii tutto su WhatsApp, allegando le foto. Creiamo card e player page, poi ti mandiamo il link di pagamento quando è tutto pronto.",
  },
  {
    question: "Quanto costano le sezioni extra?",
    answer:
      "Ogni sezione aggiuntiva costa 7,99 €: pitch scout, highlights, gallery, status mercato, percorso sportivo, interviste, contatti, fit tecnico e blog. Le attivi solo quelle che ti servono.",
  },
  {
    question: "Posso aggiungere sezioni dopo l'acquisto?",
    answer:
      "Sì. Puoi partire dal pacchetto base e aggiungere nuove sezioni in qualsiasi momento, pagando 7,99 € per ciascuna.",
  },
  {
    question: "Posso cambiare modello card dopo l'acquisto?",
    answer:
      "Sì, puoi effettuare l'upgrade da Elite a Legend in qualsiasi momento pagando solo la differenza (5,00 €).",
  },
  {
    question: "Funziona per ogni categoria?",
    answer:
      "Sì. Dalle giovanili alla Serie A, LNP, DNB e campionati esteri — la scheda si adatta al tuo ruolo, al campionato e al club.",
  },
];
