'use client'

import { useState } from 'react'
import { signIn, getSession } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const loginSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères')
})

type LoginFormData = z.infer<typeof loginSchema>

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const redirectTo = searchParams.get('redirect') || '/'

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema)
  })

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true)
    setError('')

    try {
      const result = await signIn('credentials', {
        email: data.email,
        password: data.password,
        redirect: false
      })

      if (result?.error) {
        setError('Email ou mot de passe incorrect')
      } else {
        // Récupérer la session pour déterminer la redirection
        const session = await getSession()
        if (session) {
          switch (session.user.role) {
            case 'LOCATAIRE':
              router.push('/dashboard/locataire')
              break
            case 'BAILLEUR':
              router.push('/dashboard/bailleur')
              break
            case 'ADMIN':
              router.push('/admin')
              break
            default:
              router.push(redirectTo)
          }
        } else {
          router.push(redirectTo)
        }
      }
    } catch (err) {
      setError('Une erreur est survenue. Veuillez réessayer.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 text-primary mb-4">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-2xl">domain</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight font-display">FIND Immo</h1>
          </div>
          <p className="text-text-muted">Connectez-vous à votre compte</p>
        </div>

        {/* Login Form */}
        <div className="bg-surface rounded-xl border border-border p-6 shadow-lg">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {error && (
              <div className="bg-danger/10 text-danger p-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Email
              </label>
              <input
                {...register('email')}
                type="email"
                className="input"
                placeholder="votre@email.com"
                disabled={isLoading}
              />
              {errors.email && (
                <p className="text-danger text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Mot de passe
              </label>
              <input
                {...register('password')}
                type="password"
                className="input"
                placeholder="••••••••"
                disabled={isLoading}
              />
              {errors.password && (
                <p className="text-danger text-sm mt-1">{errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link 
              href="/auth/forgot-password" 
              className="text-primary text-sm hover:underline"
            >
              Mot de passe oublié ?
            </Link>
          </div>
        </div>

        {/* Register Link */}
        <div className="text-center mt-6">
          <p className="text-text-muted">
            Pas encore de compte ?{' '}
            <Link href="/auth/register" className="text-primary font-bold hover:underline">
              S'inscrire
            </Link>
          </p>
        </div>

        {/* Demo Accounts */}
        <div className="mt-8 p-4 bg-primary/5 rounded-lg border border-primary/20">
          <p className="text-sm font-medium text-primary mb-2">Comptes de démonstration :</p>
          <div className="space-y-1 text-xs text-text-muted">
            <p><strong>Locataire:</strong> locataire@findimmo.ga / test123</p>
            <p><strong>Bailleur:</strong> bailleur@findimmo.ga / test123</p>
            <p><strong>Admin:</strong> admin@findimmo.ga / admin123</p>
          </div>
        </div>
      </div>
    </div>
  )
}
