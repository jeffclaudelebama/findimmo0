import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { mockUsers } from './data/mock-users'
import { User, Role } from './types'

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Mot de passe', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        // Mock authentication - en production, utiliser une vraie BDD
        const user = mockUsers.find(u => u.email === credentials.email)
        
        if (!user) {
          return null
        }

        // Mock password validation
        const isValidPassword = 
          (credentials.password === 'test123' && user.role !== 'ADMIN') ||
          (credentials.password === 'admin123' && user.role === 'ADMIN')

        if (!isValidPassword) {
          return null
        }

        if (!user.isActive) {
          return null
        }

        return {
          id: user.id,
          email: user.email,
          name: `${user.prenom} ${user.nom}`,
          role: user.role,
          hasVisitPass: user.hasVisitPass,
          visitPassPaidAt: user.visitPassPaidAt,
          visitPassExpiresAt: user.visitPassExpiresAt,
          favoriteIds: user.favoriteIds,
          isVerified: user.isVerified,
          telephone: user.telephone
        }
      }
    })
  ],
  session: {
    strategy: 'jwt'
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role
        token.hasVisitPass = user.hasVisitPass
        token.visitPassPaidAt = user.visitPassPaidAt
        token.visitPassExpiresAt = user.visitPassExpiresAt
        token.favoriteIds = user.favoriteIds
        token.isVerified = user.isVerified
        token.telephone = user.telephone
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.sub!
        session.user.role = token.role as Role
        session.user.hasVisitPass = token.hasVisitPass as boolean
        session.user.visitPassPaidAt = token.visitPassPaidAt as string | null
        session.user.visitPassExpiresAt = token.visitPassExpiresAt as string | null
        session.user.favoriteIds = token.favoriteIds as string[]
        session.user.isVerified = token.isVerified as boolean
        session.user.telephone = token.telephone as string
      }
      return session
    }
  },
  pages: {
    signIn: '/auth/login',
    error: '/auth/error'
  }
})

declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      email: string
      name: string
      role: Role
      hasVisitPass: boolean
      visitPassPaidAt?: string | null
      visitPassExpiresAt?: string | null
      favoriteIds: string[]
      isVerified: boolean
      telephone: string
    }
  }

  interface User {
    role: Role
    hasVisitPass: boolean
    visitPassPaidAt?: string | null
    visitPassExpiresAt?: string | null
    favoriteIds: string[]
    isVerified: boolean
    telephone: string
  }
}

declare module '@auth/core/jwt' {
  interface JWT {
    role: Role
    hasVisitPass: boolean
    visitPassPaidAt?: string | null
    visitPassExpiresAt?: string | null
    favoriteIds: string[]
    isVerified: boolean
    telephone: string
  }
}
