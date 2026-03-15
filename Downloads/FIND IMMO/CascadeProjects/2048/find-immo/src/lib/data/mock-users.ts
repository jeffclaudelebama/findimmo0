import { User } from '../types'

export const mockUsers: User[] = [
  {
    id: "locataire1",
    nom: "Moussa",
    prenom: "Ondo",
    email: "locataire@findimmo.ga",
    telephone: "+241066112233",
    role: "LOCATAIRE",
    isVerified: true,
    isActive: true,
    hasVisitPass: false,
    visitPassPaidAt: null,
    visitPassExpiresAt: null,
    favoriteIds: ["1", "3"],
    createdAt: "2024-01-01T00:00:00Z"
  },
  {
    id: "bailleur1",
    nom: "Biyogo",
    prenom: "Jean-Marc",
    email: "bailleur@findimmo.ga",
    telephone: "+24107440000",
    role: "BAILLEUR",
    isVerified: true,
    isActive: true,
    bailleurVerified: true,
    hasVisitPass: false,
    visitPassPaidAt: null,
    visitPassExpiresAt: null,
    favoriteIds: [],
    createdAt: "2024-01-01T00:00:00Z"
  },
  {
    id: "admin1",
    nom: "Admin",
    prenom: "FIND",
    email: "admin@findimmo.ga",
    telephone: "+24107779988",
    role: "ADMIN",
    isVerified: true,
    isActive: true,
    hasVisitPass: false,
    visitPassPaidAt: null,
    visitPassExpiresAt: null,
    favoriteIds: [],
    createdAt: "2024-01-01T00:00:00Z"
  }
]
