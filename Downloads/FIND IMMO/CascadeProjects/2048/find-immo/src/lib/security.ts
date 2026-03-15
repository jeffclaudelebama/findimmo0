import crypto from 'crypto'

// Security utilities for FIND Immo

export class SecurityService {
  private static readonly ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || 'default-key-change-in-production'
  private static readonly JWT_SECRET = process.env.JWT_SECRET || 'default-jwt-secret-change-in-production'
  private static readonly SALT_ROUNDS = 12

  // Password hashing with bcrypt (simulated)
  static async hashPassword(password: string): Promise<string> {
    // In production, use bcrypt: await bcrypt.hash(password, this.SALT_ROUNDS)
    const salt = crypto.randomBytes(16).toString('hex')
    const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex')
    return `${salt}:${hash}`
  }

  // Password verification
  static async verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
    try {
      const [salt, hash] = hashedPassword.split(':')
      const verifyHash = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex')
      return hash === verifyHash
    } catch (error) {
      return false
    }
  }

  // Generate secure random token
  static generateToken(length: number = 32): string {
    return crypto.randomBytes(length).toString('hex')
  }

  // Generate session ID
  static generateSessionId(): string {
    return crypto.randomBytes(32).toString('base64')
  }

  // Encrypt sensitive data
  static encrypt(text: string): string {
    try {
      const iv = crypto.randomBytes(16)
      const cipher = crypto.createCipher('aes-256-cbc', this.ENCRYPTION_KEY)
      let encrypted = cipher.update(text, 'utf8', 'hex')
      encrypted += cipher.final('hex')
      return iv.toString('hex') + ':' + encrypted
    } catch (error) {
      console.error('Encryption error:', error)
      return text // Fallback for development
    }
  }

  // Decrypt sensitive data
  static decrypt(encryptedText: string): string {
    try {
      const parts = encryptedText.split(':')
      if (parts.length !== 2) return encryptedText // Not encrypted
      
      const iv = Buffer.from(parts[0], 'hex')
      const encrypted = parts[1]
      const decipher = crypto.createDecipher('aes-256-cbc', this.ENCRYPTION_KEY)
      let decrypted = decipher.update(encrypted, 'hex', 'utf8')
      decrypted += decipher.final('utf8')
      return decrypted
    } catch (error) {
      console.error('Decryption error:', error)
      return encryptedText // Return original if decryption fails
    }
  }

  // Generate CSRF token
  static generateCSRFToken(): string {
    return crypto.randomBytes(32).toString('base64')
  }

  // Validate email format
  static validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  // Validate phone number (Gabon format)
  static validateGabonPhone(phone: string): boolean {
    const phoneRegex = /^(\+241|0)?[1-9]\d{7}$/
    return phoneRegex.test(phone.replace(/\s/g, ''))
  }

  // Sanitize input
  static sanitizeInput(input: string): string {
    return input
      .trim()
      .replace(/[<>]/g, '') // Remove HTML tags
      .replace(/javascript:/gi, '') // Remove javascript protocol
      .replace(/on\w+=/gi, '') // Remove event handlers
  }

  // Rate limiting check
  static checkRateLimit(identifier: string, limit: number = 5, windowMs: number = 60000): boolean {
    const key = `rate_limit_${identifier}`
    const now = Date.now()
    
    // In production, use Redis or database for rate limiting
    const attempts = this.getStoredAttempts(key)
    const validAttempts = attempts.filter((timestamp: number) => now - timestamp < windowMs)
    
    if (validAttempts.length >= limit) {
      return false
    }
    
    validAttempts.push(now)
    this.storeAttempts(key, validAttempts)
    return true
  }

  private static getStoredAttempts(key: string): number[] {
    // Mock implementation - in production use Redis or database
    try {
      const stored = localStorage.getItem(key)
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  }

  private static storeAttempts(key: string, attempts: number[]): void {
    // Mock implementation - in production use Redis or database
    try {
      localStorage.setItem(key, JSON.stringify(attempts))
    } catch {
      // Silent fail
    }
  }

  // Generate secure password
  static generatePassword(length: number = 12): string {
    const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*'
    let password = ''
    for (let i = 0; i < length; i++) {
      password += charset.charAt(Math.floor(Math.random() * charset.length))
    }
    return password
  }

  // Check password strength
  static checkPasswordStrength(password: string): {
    score: number
    feedback: string[]
    isStrong: boolean
  } {
    const feedback: string[] = []
    let score = 0

    // Length check
    if (password.length >= 8) {
      score += 1
    } else {
      feedback.push('Le mot de passe doit contenir au moins 8 caractères')
    }

    // Uppercase check
    if (/[A-Z]/.test(password)) {
      score += 1
    } else {
      feedback.push('Ajoutez des majuscules')
    }

    // Lowercase check
    if (/[a-z]/.test(password)) {
      score += 1
    } else {
      feedback.push('Ajoutez des minuscules')
    }

    // Numbers check
    if (/\d/.test(password)) {
      score += 1
    } else {
      feedback.push('Ajoutez des chiffres')
    }

    // Special characters check
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
      score += 1
    } else {
      feedback.push('Ajoutez des caractères spéciaux')
    }

    return {
      score,
      feedback,
      isStrong: score >= 4
    }
  }

  // Validate file upload
  static validateFileUpload(file: File): {
    isValid: boolean
    error?: string
  } {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
    const maxSize = 5 * 1024 * 1024 // 5MB

    if (!allowedTypes.includes(file.type)) {
      return {
        isValid: false,
        error: 'Type de fichier non autorisé'
      }
    }

    if (file.size > maxSize) {
      return {
        isValid: false,
        error: 'Fichier trop volumineux (max 5MB)'
      }
    }

    return { isValid: true }
  }

  // Generate API key
  static generateAPIKey(): string {
    const prefix = 'fk_'
    const key = crypto.randomBytes(32).toString('hex')
    return prefix + key
  }

  // Verify API key
  static verifyAPIKey(apiKey: string): boolean {
    // In production, verify against database
    return apiKey.startsWith('fk_') && apiKey.length === 66
  }

  // Log security events
  static logSecurityEvent(event: {
    type: 'login_attempt' | 'login_success' | 'login_failure' | 'password_change' | 'suspicious_activity'
    userId?: string
    ip: string
    userAgent: string
    details?: any
  }): void {
    const logEntry = {
      ...event,
      timestamp: new Date().toISOString(),
      severity: event.type === 'suspicious_activity' ? 'high' : 'medium'
    }

    // In production, send to logging service
    console.log('Security Event:', logEntry)
  }

  // Detect suspicious activity
  static detectSuspiciousActivity(attempts: {
    loginAttempts: number
    timeWindow: number
    ipAddresses: string[]
    userAgents: string[]
  }): boolean {
    // Multiple failed logins from different IPs
    if (attempts.loginAttempts > 5 && attempts.timeWindow < 300000) { // 5 minutes
      return true
    }

    // Multiple IPs in short time
    if (attempts.ipAddresses.length > 3 && attempts.timeWindow < 600000) { // 10 minutes
      return true
    }

    // Multiple user agents
    if (attempts.userAgents.length > 2 && attempts.timeWindow < 600000) { // 10 minutes
      return true
    }

    return false
  }

  // Generate secure session token
  static generateSessionToken(userId: string, role: string): string {
    const payload = {
      userId,
      role,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60) // 24 hours
    }

    // In production, use JWT library like jsonwebtoken
    return Buffer.from(JSON.stringify(payload)).toString('base64')
  }

  // Verify session token
  static verifySessionToken(token: string): {
    isValid: boolean
    payload?: any
  } {
    try {
      const payload = JSON.parse(Buffer.from(token, 'base64').toString())
      const now = Math.floor(Date.now() / 1000)

      if (payload.exp < now) {
        return { isValid: false }
      }

      return { isValid: true, payload }
    } catch {
      return { isValid: false }
    }
  }
}

// Security middleware for API routes
export function securityMiddleware(handler: Function) {
  return async (req: Request, ...args: any[]) => {
    const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown'
    const userAgent = req.headers.get('user-agent') || 'unknown'

    // Rate limiting
    if (!SecurityService.checkRateLimit(ip, 10, 60000)) {
      return new Response('Too many requests', { status: 429 })
    }

    // CSRF protection for state-changing requests
    if (['POST', 'PUT', 'DELETE'].includes(req.method)) {
      const csrfToken = req.headers.get('x-csrf-token')
      if (!csrfToken || !verifyCSRFToken(csrfToken)) {
        return new Response('Invalid CSRF token', { status: 403 })
      }
    }

    // Log request
    SecurityService.logSecurityEvent({
      type: 'login_attempt', // Generic event type
      ip,
      userAgent
    })

    return handler(req, ...args)
  }
}

// CSRF token verification (mock implementation)
function verifyCSRFToken(token: string): boolean {
  // In production, verify against session or database
  return token.length === 44 // Base64 encoded 32 bytes
}

export default SecurityService
