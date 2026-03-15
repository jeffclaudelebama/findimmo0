'use client'

import { useSession } from 'next-auth/react'
import { Role } from '@/lib/types'

export function useRole() {
  const { data: session, status } = useSession()

  const userRole = session?.user?.role as Role | undefined

  return {
    role: userRole,
    isLoading: status === 'loading',
    isAuthenticated: status === 'authenticated',
    isLocataire: userRole === 'LOCATAIRE',
    isBailleur: userRole === 'BAILLEUR',
    isAdmin: userRole === 'ADMIN',
    canAccessLocataireDashboard: userRole === 'LOCATAIRE' || userRole === 'ADMIN',
    canAccessBailleurDashboard: userRole === 'BAILLEUR' || userRole === 'ADMIN',
    canAccessAdmin: userRole === 'ADMIN',
    canPublishProperty: userRole === 'BAILLEUR' || userRole === 'ADMIN'
  }
}
