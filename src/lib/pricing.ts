export const PRICING = {
  sectionAddon: 7.99,
  baseLabel: "Prezzo base",
  sectionLabel: "Per sezione aggiuntiva",
} as const;

export const PLAYER_PAGE_SECTIONS = [
  {
    id: "pitch-scout",
    name: "Pitch scout",
    description: "Presentazione rapida per club e scout in 30 secondi.",
  },
  {
    id: "highlights",
    name: "Highlights",
    description: "Video, clip e recap mensili della stagione.",
  },
  {
    id: "gallery",
    name: "Gallery",
    description: "Foto da campo, allenamento e momenti di squadra.",
  },
  {
    id: "status-mercato",
    name: "Status mercato",
    description: "Disponibilità, finestre temporali e zone valutate.",
  },
  {
    id: "percorso-sportivo",
    name: "Percorso sportivo",
    description: "Timeline stagioni, club e categorie del tuo percorso.",
  },
  {
    id: "interviste",
    name: "Interviste",
    description: "Citazioni, interviste e contenuti personali.",
  },
  {
    id: "contatti",
    name: "Contatti",
    description: "Canali diretti per club, scout e procuratori.",
  },
  {
    id: "fit-tecnico",
    name: "Fit tecnico",
    description: "Profilo tattico, punti di forza e fit ideale in roster.",
  },
  {
    id: "blog",
    name: "Blog",
    description: "Aggiornamenti, pensieri e contenuti extra sulla stagione.",
  },
] as const;
