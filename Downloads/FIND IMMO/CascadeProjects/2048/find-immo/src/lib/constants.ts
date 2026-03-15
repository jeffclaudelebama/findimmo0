export const FIND_IMMO_CONFIG = {
  // RÈGLES BUSINESS — NE JAMAIS MODIFIER
  COMMISSION_RATE:        0.20,
  COMMISSION_LABEL:       "20%",
  COMMISSION_DESCRIPTION: "20% des frais — contre 100% en agence traditionnelle",
  AGENCE_TRAD_RATE:       1.0,
  VISIT_PASS_PRICE_FCFA:  10000,
  VISIT_PASS_LABEL:       "10.000 FCFA",
  VISIT_PASS_DESCRIPTION: "Accès illimité à toutes vos visites, jusqu'à votre signature",
  FCFA_TO_EUR:            0.001524,   // 1 EUR = 655,957 FCFA
  WHATSAPP_NUMBER:        process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  EMAIL_CONTACT:          process.env.NEXT_PUBLIC_EMAIL_CONTACT ?? "",
} as const

export const QUARTIERS_LIBREVILLE = [
  "Sablière", "Angondjé", "Batterie IV", "Glass", "Louis",
  "Owendo", "Akanda", "Centre-Ville", "Nzeng-Ayong", "PK8",
  "PK12", "Lalala", "Montagne Sainte", "Plein Ciel", "IAI",
  "Kougouleu", "Bikélé", "Bambouchine"
] as const

export const VILLES_GABON = [
  "Libreville", "Port-Gentil", "Franceville", "Oyem",
  "Moanda", "Lambaréné", "Tchibanga", "Ntoum"
] as const

export const TYPES_BIEN = [
  { value: "appartement", label: "Appartement", icon: "Building2",  description: "Logement en immeuble" },
  { value: "maison",      label: "Maison",       icon: "Home",       description: "Villa, pavillon, ferme" },
  { value: "villa",       label: "Villa",         icon: "Castle",     description: "Résidence de standing" },
  { value: "studio",      label: "Studio",        icon: "BedSingle",  description: "Espace unique optimisé" },
  { value: "terrain",     label: "Terrain",       icon: "Map",        description: "Parcelle titrée ou non" },
] as const

export const METHODES_PAIEMENT = [
  { value: "stripe",   label: "Carte bancaire",   couleur: "#635BFF" },
  { value: "paypal",   label: "PayPal",            couleur: "#003087" },
  { value: "whatsapp", label: "WhatsApp Pay",      couleur: "#25D366" },
  { value: "virement", label: "Virement bancaire", couleur: "#1B4332" },
] as const

export const PAYMENT_TYPE_LABELS = {
  forfait_visite:   "Forfait Visites Illimitées — 10.000 FCFA",
  frais_agence:     "Frais d'agence FIND Immo (20%)",
  premium_bailleur: "Plan Premium Bailleur",
} as const
