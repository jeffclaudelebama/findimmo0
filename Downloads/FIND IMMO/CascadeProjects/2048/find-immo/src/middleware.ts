import { auth } from '@/lib/auth'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  const session = await auth()
  const { pathname } = request.nextUrl

  // Routes publiques
  const publicRoutes = [
    '/',
    '/recherche',
    '/bien/[id]',
    '/a-propos',
    '/auth/login',
    '/auth/register',
    '/paiement/succes',
    '/paiement/erreur'
  ]

  // Vérifier si la route actuelle est publique
  const isPublicRoute = publicRoutes.some(route => {
    // Gérer les routes dynamiques
    if (route.includes('[') && route.includes(']')) {
      const routePattern = route.replace(/\[.*?\]/g, '[^/]+')
      const regex = new RegExp(`^${routePattern}$`)
      return regex.test(pathname)
    }
    return pathname === route
  })

  // Si la route est publique, permettre l'accès
  if (isPublicRoute) {
    return NextResponse.next()
  }

  // Si pas de session, rediriger vers login
  if (!session) {
    const loginUrl = new URL('/auth/login', request.url)
    loginUrl.searchParams.set('redirect', pathname)
    return NextResponse.redirect(loginUrl)
  }

  const userRole = session.user.role

  // Protection des routes par rôle
  if (pathname.startsWith('/dashboard/locataire')) {
    if (userRole !== 'LOCATAIRE' && userRole !== 'ADMIN') {
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }
  }

  if (pathname.startsWith('/dashboard/bailleur')) {
    if (userRole !== 'BAILLEUR' && userRole !== 'ADMIN') {
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }
  }

  if (pathname.startsWith('/admin')) {
    if (userRole !== 'ADMIN') {
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }
  }

  // Route /publier réservée aux bailleurs
  if (pathname === '/publier') {
    if (userRole !== 'BAILLEUR' && userRole !== 'ADMIN') {
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.png$|.*\\.jpg$|.*\\.jpeg$|.*\\.gif$|.*\\.svg$).*)',
  ],
}
