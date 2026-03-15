'use client'

import { useSession } from 'next-auth/react'
import { User } from '@/lib/types'

export function useCurrentUser() {
  const { data: session, status } = useSession()

  const user: User | null = session?.user ? {
    id: session.user.id,
    nom: session.user.name?.split(' ')[1] || '',
    prenom: session.user.name?.split(' ')[0] || '',
    email: session.user.email,
    telephone: session.user.telephone,
    role: session.user.role,
    isVerified: session.user.isVerified,
    isActive: true,
    hasVisitPass: session.user.hasVisitPass,
    visitPassPaidAt: session.user.visitPassPaidAt,
    visitPassExpiresAt: session.user.visitPassExpiresAt,
    favoriteIds: session.user.favoriteIds,
    createdAt: new Date().toISOString()
  } : null

  return {
    user,
    isLoading: status === 'loading',
    isAuthenticated: status === 'authenticated',
    isLocataire: session?.user?.role === 'LOCATAIRE',
    isBailleur: session?.user?.role === 'BAILLEUR',
    isAdmin: session?.user?.role === 'ADMIN'
  }
}
