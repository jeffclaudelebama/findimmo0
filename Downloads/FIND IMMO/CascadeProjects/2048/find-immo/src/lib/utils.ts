import { FIND_IMMO_CONFIG } from './constants'

export function formatPrice(fcfa: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XOF',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(fcfa).replace('XOF', 'FCFA')
}

export function calculateFees(price: number) {
  return {
    agenceTrad:    price,
    findImmo:      Math.round(price * FIND_IMMO_CONFIG.COMMISSION_RATE),
    economie:      Math.round(price * (FIND_IMMO_CONFIG.AGENCE_TRAD_RATE - FIND_IMMO_CONFIG.COMMISSION_RATE)),
    economieLabel: `${Math.round((FIND_IMMO_CONFIG.AGENCE_TRAD_RATE - FIND_IMMO_CONFIG.COMMISSION_RATE) * 100)}% d'économie`
  }
}

export function generateReference(): string {
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).substring(2, 6).toUpperCase()
  return `REF-LBV-${timestamp}${random}`
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}

export function fcfaToEur(fcfa: number): number {
  return Math.round(fcfa * FIND_IMMO_CONFIG.FCFA_TO_EUR * 100) / 100
}

export function formatPhoneNumber(phone: string): string {
  // Format téléphone gabonais
  const cleaned = phone.replace(/\D/g, '')
  if (cleaned.length === 8) {
    return `${cleaned.slice(0, 2)} ${cleaned.slice(2, 4)} ${cleaned.slice(4, 6)} ${cleaned.slice(6)}`
  }
  return phone
}

export function slugify(text: string): string {
  return text
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-')
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trim() + '...'
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}
