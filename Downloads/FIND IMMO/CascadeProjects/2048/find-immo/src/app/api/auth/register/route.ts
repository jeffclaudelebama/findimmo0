import { NextRequest, NextResponse } from 'next/server'
import { mockUsers } from '@/lib/data/mock-users'
import { User, Role } from '@/lib/types'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { nom, prenom, email, telephone, password, role } = body

    // Validation basique
    if (!nom || !prenom || !email || !telephone || !password || !role) {
      return NextResponse.json(
        { message: 'Tous les champs sont requis' },
        { status: 400 }
      )
    }

    // Vérifier si l'utilisateur existe déjà
    const existingUser = mockUsers.find(u => u.email === email)
    if (existingUser) {
      return NextResponse.json(
        { message: 'Un compte avec cet email existe déjà' },
        { status: 409 }
      )
    }

    // Mock user creation - en production, sauvegarder en BDD
    const newUser: User = {
      id: `user_${Date.now()}`,
      nom,
      prenom,
      email,
      telephone,
      role: role as Role,
      isVerified: role === 'ADMIN', // Les admins sont pré-vérifiés
      isActive: true,
      hasVisitPass: false,
      visitPassPaidAt: null,
      visitPassExpiresAt: null,
      favoriteIds: [],
      createdAt: new Date().toISOString()
    }

    // En production, sauvegarder newUser en base de données
    console.log('Nouvel utilisateur créé:', newUser)

    return NextResponse.json(
      { 
        message: 'Compte créé avec succès',
        user: {
          id: newUser.id,
          email: newUser.email,
          role: newUser.role
        }
      },
      { status: 201 }
    )

  } catch (error) {
    console.error('Erreur lors de l\'inscription:', error)
    return NextResponse.json(
      { message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
