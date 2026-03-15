'use client'

import { useSession } from 'next-auth/react'

export function useVisitPass() {
  const { data: session, status } = useSession()

  const hasPass = session?.user?.hasVisitPass ?? false
  const paidAt = session?.user?.visitPassPaidAt
  const expiresAt = session?.user?.visitPassExpiresAt

  const isActive = hasPass && (!expiresAt || new Date(expiresAt) > new Date())

  return {
    hasPass,
    paidAt,
    expiresAt,
    isActive,
    isLoading: status === 'loading',
    needsPass: !hasPass,
    canVisitUnlimited: isActive
  }
}
