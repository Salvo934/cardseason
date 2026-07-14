import type { CardModel } from "@/lib/constants";
import { CARD_MODELS, formatPrice } from "@/lib/constants";
import { PLAYER_PAGE_SECTIONS } from "@/lib/pricing";

export const CONTACT = {
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "393274597773",
} as const;

export const BASKETBALL_ROLES = [
  "Playmaker / PG",
  "Guardia / SG",
  "Ala piccola / SF",
  "Ala grande / PF",
  "Centro / C",
] as const;

export interface OrderFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  instagram: string;
  jerseyNumber: string;
  role: string;
  height: string;
  birthYear: string;
  nationality: string;
  club: string;
  league: string;
  season: string;
  ppg: string;
  rpg: string;
  apg: string;
  games: string;
  mpg: string;
  fgPct: string;
  threePtPct: string;
  ftPct: string;
  playingStyle: string;
  extraSections: string[];
}

export const INITIAL_ORDER_FORM: OrderFormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  instagram: "",
  jerseyNumber: "",
  role: BASKETBALL_ROLES[2],
  height: "",
  birthYear: "",
  nationality: "Italia",
  club: "",
  league: "",
  season: "2025/26",
  ppg: "",
  rpg: "",
  apg: "",
  games: "",
  mpg: "",
  fgPct: "",
  threePtPct: "",
  ftPct: "",
  playingStyle: "",
  extraSections: [],
};

function line(label: string, value: string) {
  if (!value.trim()) return null;
  return `${label}: ${value.trim()}`;
}

export function buildWhatsAppMessage(
  model: CardModel,
  data: OrderFormData
): string {
  const card = CARD_MODELS.find((m) => m.id === model)!;
  const sectionNames = data.extraSections
    .map((id) => PLAYER_PAGE_SECTIONS.find((s) => s.id === id)?.name)
    .filter(Boolean);

  const extraTotal = sectionNames.length * 7.99;
  const estimatedTotal = card.price + extraTotal;

  const parts = [
    "🎴 *NUOVA RICHIESTA CARDSEASON*",
    "",
    `*Modello:* ${card.name}`,
    `*Prezzo base:* ${formatPrice(card.price)}`,
    sectionNames.length > 0
      ? `*Sezioni extra:* ${sectionNames.join(", ")} (+${formatPrice(extraTotal)})`
      : "*Sezioni extra:* nessuna",
    `*Totale stimato:* ${formatPrice(estimatedTotal)}`,
    "",
    "👤 *CONTATTI*",
    line("Nome", `${data.firstName} ${data.lastName}`),
    line("Email", data.email),
    line("Telefono", data.phone),
    line("Instagram", data.instagram),
    "",
    "🏀 *DATI ATLETA*",
    line("Numero", data.jerseyNumber ? `#${data.jerseyNumber}` : ""),
    line("Ruolo", data.role),
    line("Altezza", data.height ? `${data.height} cm` : ""),
    line("Classe", data.birthYear),
    line("Nazionalità", data.nationality),
    line("Club", data.club),
    line("Campionato", data.league),
    line("Stagione", data.season),
    "",
    "📊 *STATISTICHE*",
    line("PPG", data.ppg),
    line("RPG", data.rpg),
    line("APG", data.apg),
    line("Partite", data.games),
    line("MPG", data.mpg),
    line("FG%", data.fgPct ? `${data.fgPct}%` : ""),
    line("3PT%", data.threePtPct ? `${data.threePtPct}%` : ""),
    line("FT%", data.ftPct ? `${data.ftPct}%` : ""),
  ];

  if (data.playingStyle.trim()) {
    parts.push("", "🎯 *MODO DI GIOCARE*", data.playingStyle.trim());
  }

  parts.push(
    "",
    "📷 *FOTO*",
    "Invierò le foto per card e player page separatamente in chat.",
    "",
    "Attendo conferma e link di pagamento quando card e player page sono pronte. Grazie!"
  );

  return parts.filter((p) => p !== null).join("\n");
}

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function validateOrderForm(data: OrderFormData): string | null {
  if (!data.firstName.trim()) return "Inserisci il nome";
  if (!data.lastName.trim()) return "Inserisci il cognome";
  if (!data.email.trim()) return "Inserisci l'email";
  if (!data.phone.trim()) return "Inserisci il telefono";
  if (!data.jerseyNumber.trim()) return "Inserisci il numero di maglia";
  if (!data.height.trim()) return "Inserisci l'altezza";
  if (!data.birthYear.trim()) return "Inserisci la classe / anno di nascita";
  if (!data.club.trim()) return "Inserisci il club attuale";
  if (!data.league.trim()) return "Inserisci il campionato";
  if (!data.playingStyle.trim()) return "Descrivi il tuo modo di giocare";
  return null;
}
