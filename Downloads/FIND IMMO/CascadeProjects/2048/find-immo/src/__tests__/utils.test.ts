import { formatPrice, calculateFees, generateReference } from '@/lib/utils'

describe('Utils', () => {
  describe('formatPrice', () => {
    it('formats price with FCFA currency', () => {
      expect(formatPrice(100000)).toBe('100.000 FCFA')
      expect(formatPrice(5000000)).toBe('5.000.000 FCFA')
    })

    it('handles zero price', () => {
      expect(formatPrice(0)).toBe('0 FCFA')
    })

    it('formats small numbers correctly', () => {
      expect(formatPrice(500)).toBe('500 FCFA')
    })
  })

  describe('calculateFees', () => {
    it('calculates 20% commission correctly', () => {
      expect(calculateFees(1000000)).toBe(200000)
      expect(calculateFees(500000)).toBe(100000)
    })

    it('handles zero amount', () => {
      expect(calculateFees(0)).toBe(0)
    })

    it('handles large amounts', () => {
      expect(calculateFees(10000000)).toBe(2000000)
    })
  })

  describe('generateReference', () => {
    it('generates reference with correct format', () => {
      const ref = generateReference()
      expect(ref).toMatch(/^REF-LBV-[A-Z0-9]{8}$/)
    })

    it('generates unique references', () => {
      const ref1 = generateReference()
      const ref2 = generateReference()
      expect(ref1).not.toBe(ref2)
    })

    it('generates reference with custom prefix', () => {
      const ref = generateReference('TEST')
      expect(ref).toMatch(/^REF-TEST-[A-Z0-9]{8}$/)
    })
  })
})
