import { Payment } from '../types'

export const mockPayments: Payment[] = [
  {
    id: "pay1",
    reference: "REF-LBV-PAY001",
    userId: "locataire1",
    bienId: "1",
    bienTitre: "Appartement F4 moderne - Angondjé",
    type: "forfait_visite",
    methode: "stripe",
    montantFCFA: 10000,
    montantEUR: 15.24,
    statut: "confirmed",
    stripeSessionId: "cs_test_123",
    createdAt: "2024-01-15T11:00:00Z",
    confirmedAt: "2024-01-15T11:02:00Z"
  },
  {
    id: "pay2",
    reference: "REF-LBV-PAY002",
    userId: "locataire1",
    bienId: "3",
    bienTitre: "Villa Basse - Port-Gentil",
    type: "frais_agence",
    methode: "whatsapp",
    montantFCFA: 17000000, // 20% de 85M
    statut: "pending",
    createdAt: "2024-01-14T16:30:00Z"
  },
  {
    id: "pay3",
    reference: "REF-LBV-PAY003",
    userId: "bailleur1",
    type: "premium_bailleur",
    methode: "paypal",
    montantFCFA: 50000,
    montantEUR: 76.20,
    statut: "confirmed",
    paypalOrderId: "PAY-123ABC",
    createdAt: "2024-01-10T09:00:00Z",
    confirmedAt: "2024-01-10T09:05:00Z"
  }
]
