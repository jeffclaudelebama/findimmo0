import SecurityService from '@/lib/security'

describe('SecurityService', () => {
  describe('Password hashing and verification', () => {
    it('hashes password correctly', async () => {
      const password = 'testPassword123'
      const hashedPassword = await SecurityService.hashPassword(password)
      
      expect(hashedPassword).toContain(':')
      expect(hashedPassword.length).toBeGreaterThan(50)
    })

    it('verifies correct password', async () => {
      const password = 'testPassword123'
      const hashedPassword = await SecurityService.hashPassword(password)
      
      const isValid = await SecurityService.verifyPassword(password, hashedPassword)
      expect(isValid).toBe(true)
    })

    it('rejects incorrect password', async () => {
      const password = 'testPassword123'
      const wrongPassword = 'wrongPassword'
      const hashedPassword = await SecurityService.hashPassword(password)
      
      const isValid = await SecurityService.verifyPassword(wrongPassword, hashedPassword)
      expect(isValid).toBe(false)
    })
  })

  describe('Token generation', () => {
    it('generates token with specified length', () => {
      const token = SecurityService.generateToken(32)
      expect(token).toHaveLength(64) // 32 bytes = 64 hex characters
    })

    it('generates different tokens', () => {
      const token1 = SecurityService.generateToken(16)
      const token2 = SecurityService.generateToken(16)
      expect(token1).not.toBe(token2)
    })

    it('generates session ID', () => {
      const sessionId = SecurityService.generateSessionId()
      expect(sessionId).toBeTruthy()
      expect(sessionId.length).toBeGreaterThan(0)
    })
  })

  describe('Encryption and decryption', () => {
    it('encrypts and decrypts text correctly', () => {
      const originalText = 'Sensitive data'
      const encrypted = SecurityService.encrypt(originalText)
      const decrypted = SecurityService.decrypt(encrypted)
      
      expect(decrypted).toBe(originalText)
    })

    it('handles empty string', () => {
      const originalText = ''
      const encrypted = SecurityService.encrypt(originalText)
      const decrypted = SecurityService.decrypt(encrypted)
      
      expect(decrypted).toBe(originalText)
    })

    it('returns original text if decryption fails', () => {
      const invalidEncrypted = 'invalid:encrypted:text'
      const decrypted = SecurityService.decrypt(invalidEncrypted)
      
      expect(decrypted).toBe(invalidEncrypted)
    })
  })

  describe('Input validation', () => {
    it('validates email format correctly', () => {
      expect(SecurityService.validateEmail('test@example.com')).toBe(true)
      expect(SecurityService.validateEmail('user.name@domain.co.uk')).toBe(true)
      expect(SecurityService.validateEmail('invalid-email')).toBe(false)
      expect(SecurityService.validateEmail('@domain.com')).toBe(false)
      expect(SecurityService.validateEmail('user@')).toBe(false)
    })

    it('validates Gabon phone numbers', () => {
      expect(SecurityService.validateGabonPhone('+24107440000')).toBe(true)
      expect(SecurityService.validateGabonPhone('07440000')).toBe(true)
      expect(SecurityService.validateGabonPhone('+24112345678')).toBe(true)
      expect(SecurityService.validateGabonPhone('01234567')).toBe(false)
      expect(SecurityService.validateGabonPhone('+24101234567')).toBe(false)
      expect(SecurityService.validateGabonPhone('12345678')).toBe(false)
    })

    it('sanitizes input correctly', () => {
      const maliciousInput = '<script>alert("xss")</script>Hello World'
      const sanitized = SecurityService.sanitizeInput(maliciousInput)
      
      expect(sanitized).toBe('alert("xss")Hello World')
      expect(sanitized).not.toContain('<script>')
      expect(sanitized).not.toContain('</script>')
    })
  })

  describe('Password strength checker', () => {
    it('identifies strong passwords', () => {
      const strongPassword = 'StrongP@ssw0rd!'
      const result = SecurityService.checkPasswordStrength(strongPassword)
      
      expect(result.isStrong).toBe(true)
      expect(result.score).toBeGreaterThanOrEqual(4)
      expect(result.feedback).toHaveLength(0)
    })

    it('identifies weak passwords', () => {
      const weakPassword = 'weak'
      const result = SecurityService.checkPasswordStrength(weakPassword)
      
      expect(result.isStrong).toBe(false)
      expect(result.score).toBeLessThan(4)
      expect(result.feedback.length).toBeGreaterThan(0)
    })

    it('provides helpful feedback', () => {
      const password = 'password'
      const result = SecurityService.checkPasswordStrength(password)
      
      expect(result.feedback).toContain('majuscules')
      expect(result.feedback).toContain('chiffres')
      expect(result.feedback).toContain('caractères spéciaux')
    })
  })

  describe('File validation', () => {
    it('validates allowed file types', () => {
      const validFile = new File(['test'], 'test.jpg', { type: 'image/jpeg' })
      const result = SecurityService.validateFileUpload(validFile)
      
      expect(result.isValid).toBe(true)
      expect(result.error).toBeUndefined()
    })

    it('rejects disallowed file types', () => {
      const invalidFile = new File(['test'], 'test.txt', { type: 'text/plain' })
      const result = SecurityService.validateFileUpload(invalidFile)
      
      expect(result.isValid).toBe(false)
      expect(result.error).toBe('Type de fichier non autorisé')
    })

    it('rejects oversized files', () => {
      const largeFile = new File(['x'.repeat(6 * 1024 * 1024)], 'large.jpg', { type: 'image/jpeg' })
      const result = SecurityService.validateFileUpload(largeFile)
      
      expect(result.isValid).toBe(false)
      expect(result.error).toBe('Fichier trop volumineux (max 5MB)')
    })
  })

  describe('API key generation', () => {
    it('generates API key with correct format', () => {
      const apiKey = SecurityService.generateAPIKey()
      
      expect(apiKey).toStartWith('fk_')
      expect(apiKey).toHaveLength(66) // fk_ + 64 hex characters
    })

    it('verifies API key format', () => {
      const validKey = 'fk_' + 'a'.repeat(64)
      expect(SecurityService.verifyAPIKey(validKey)).toBe(true)
      
      const invalidKey = 'invalid_key'
      expect(SecurityService.verifyAPIKey(invalidKey)).toBe(false)
    })
  })

  describe('Rate limiting', () => {
    beforeEach(() => {
      // Clear localStorage before each test
      localStorage.clear()
    })

    it('allows requests within limit', () => {
      const identifier = 'test-user'
      
      // First 5 requests should be allowed
      for (let i = 0; i < 5; i++) {
        expect(SecurityService.checkRateLimit(identifier, 5, 60000)).toBe(true)
      }
    })

    it('blocks requests exceeding limit', () => {
      const identifier = 'test-user'
      
      // Exceed limit
      for (let i = 0; i < 6; i++) {
        SecurityService.checkRateLimit(identifier, 5, 60000)
      }
      
      // 6th request should be blocked
      expect(SecurityService.checkRateLimit(identifier, 5, 60000)).toBe(false)
    })
  })

  describe('Suspicious activity detection', () => {
    it('detects multiple failed logins', () => {
      const attempts = {
        loginAttempts: 6,
        timeWindow: 300000, // 5 minutes
        ipAddresses: ['192.168.1.1'],
        userAgents: ['Mozilla/5.0']
      }
      
      expect(SecurityService.detectSuspiciousActivity(attempts)).toBe(true)
    })

    it('detects multiple IP addresses', () => {
      const attempts = {
        loginAttempts: 3,
        timeWindow: 600000, // 10 minutes
        ipAddresses: ['192.168.1.1', '192.168.1.2', '192.168.1.3', '192.168.1.4'],
        userAgents: ['Mozilla/5.0']
      }
      
      expect(SecurityService.detectSuspiciousActivity(attempts)).toBe(true)
    })

    it('does not flag normal activity', () => {
      const attempts = {
        loginAttempts: 2,
        timeWindow: 300000,
        ipAddresses: ['192.168.1.1'],
        userAgents: ['Mozilla/5.0']
      }
      
      expect(SecurityService.detectSuspiciousActivity(attempts)).toBe(false)
    })
  })

  describe('Session tokens', () => {
    it('generates valid session token', () => {
      const token = SecurityService.generateSessionToken('user123', 'LOCATAIRE')
      
      expect(token).toBeTruthy()
      expect(typeof token).toBe('string')
    })

    it('verifies valid session token', () => {
      const token = SecurityService.generateSessionToken('user123', 'LOCATAIRE')
      const result = SecurityService.verifySessionToken(token)
      
      expect(result.isValid).toBe(true)
      expect(result.payload).toBeDefined()
      expect(result.payload.userId).toBe('user123')
      expect(result.payload.role).toBe('LOCATAIRE')
    })

    it('rejects invalid session token', () => {
      const invalidToken = 'invalid.token.here'
      const result = SecurityService.verifySessionToken(invalidToken)
      
      expect(result.isValid).toBe(false)
      expect(result.payload).toBeUndefined()
    })
  })
})
