export type Role = "LOCATAIRE" | "BAILLEUR" | "ADMIN"
export type PropertyType = "appartement" | "maison" | "villa" | "studio" | "terrain"
export type TransactionType = "louer" | "vendre"
export type PropertyStatus = "active" | "en_attente" | "suspendue" | "vendue" | "louee"
export type PaymentMethod = "stripe" | "paypal" | "whatsapp" | "virement"
export type PaymentStatus = "pending" | "confirmed" | "failed" | "refunded"
export type PaymentType = "forfait_visite" | "frais_agence" | "premium_bailleur"
export type VisitStatus = "en_attente" | "confirme" | "refuse" | "reporte"

export interface Property {
  id: string
  titre: string
  type: PropertyType
  transaction: TransactionType
  prix: number                      // FCFA
  surface: number                   // m²
  chambres?: number
  sallesDeBain?: number
  etat?: "meuble" | "non_meuble" | "neuf"
  quartier: string
  ville: string
  adresse?: string
  description: string
  photos: string[]
  equipements: string[]
  statut: PropertyStatus
  bailleurId: string
  bailleurNom: string
  bailleurTelephone: string
  isVerified: boolean
  isNew: boolean
  isPremium: boolean
  reference: string                 // REF-LBV-XXXXXX
  coordinates: { lat: number; lng: number }
  vues: number
  favorisCount: number
  createdAt: string
  updatedAt: string
}

export interface User {
  id: string
  nom: string
  prenom: string
  email: string
  telephone: string
  role: Role
  isVerified: boolean
  isActive: boolean
  avatar?: string
  // Locataire
  hasVisitPass: boolean
  visitPassPaidAt?: string | null
  visitPassExpiresAt?: string | null  // null = jusqu'à signature
  favoriteIds: string[]
  // Bailleur
  bailleurVerified?: boolean
  createdAt: string
}

export interface Payment {
  id: string
  reference: string                 // REF-LBV-XXXXXX
  userId: string
  bienId?: string
  bienTitre?: string
  type: PaymentType
  methode: PaymentMethod
  montantFCFA: number
  montantEUR?: number
  statut: PaymentStatus
  stripeSessionId?: string
  paypalOrderId?: string
  preuveVirementUrl?: string
  confirmedByAdminId?: string
  createdAt: string
  confirmedAt?: string
}

export interface VisitRequest {
  id: string
  bienId: string
  bienTitre: string
  bienPhoto: string
  locataireId: string
  locataireNom: string
  locataireTelephone: string
  dateSouhaitee: string
  heureSouhaitee: string
  message?: string
  statut: VisitStatus
  motifRefus?: string
  createdAt: string
}

export interface SearchFilters {
  transaction?: TransactionType
  type?: PropertyType
  ville?: string
  quartier?: string
  prixMin?: number
  prixMax?: number
  surfaceMin?: number
  surfaceMax?: number
  chambresMin?: number
  isPremium?: boolean
  sortBy?: "recents" | "prix_asc" | "prix_desc" | "surface"
}

export interface Alert {
  id: string
  userId: string
  filters: SearchFilters
  frequence: "instantane" | "quotidien" | "hebdomadaire"
  isActive: boolean
  createdAt: string
}
