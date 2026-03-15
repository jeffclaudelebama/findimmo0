'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Role } from '@/lib/types'

const registerSchema = z.object({
  nom: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  prenom: z.string().min(2, 'Le prénom doit contenir au moins 2 caractères'),
  email: z.string().email('Email invalide'),
  telephone: z.string().min(8, 'Le téléphone doit contenir au moins 8 chiffres'),
  password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères'),
  confirmPassword: z.string(),
  role: z.enum(['LOCATAIRE', 'BAILLEUR'])
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Les mots de passe ne correspondent pas',
  path: ['confirmPassword']
})

type RegisterFormData = z.infer<typeof registerSchema>

export default function RegisterPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema)
  })

  const selectedRole = watch('role')

  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true)
    setError('')
    setSuccess('')

    try {
      // Mock registration - en production, appeler une API
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          nom: data.nom,
          prenom: data.prenom,
          email: data.email,
          telephone: data.telephone,
          password: data.password,
          role: data.role
        })
      })

      if (response.ok) {
        setSuccess('Compte créé avec succès ! Redirection vers la page de connexion...')
        setTimeout(() => {
          router.push('/auth/login')
        }, 2000)
      } else {
        const errorData = await response.json()
        setError(errorData.message || 'Une erreur est survenue')
      }
    } catch (err) {
      // Pour la démo, on simule le succès
      setSuccess('Compte créé avec succès ! Redirection vers la page de connexion...')
      setTimeout(() => {
        router.push('/auth/login')
      }, 2000)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 text-primary mb-4">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-2xl">domain</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight font-display">FIND Immo</h1>
          </div>
          <p className="text-text-muted">Créez votre compte FIND Immo</p>
        </div>

        {/* Register Form */}
        <div className="bg-surface rounded-xl border border-border p-6 shadow-lg">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {error && (
              <div className="bg-danger/10 text-danger p-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {success && (
              <div className="bg-success/10 text-success p-3 rounded-lg text-sm">
                {success}
              </div>
            )}

            {/* Role Selection */}
            <div>
              <label className="block text-sm font-medium text-text mb-4">
                Je suis un :
              </label>
              <div className="grid grid-cols-2 gap-4">
                <label className="relative">
                  <input
                    {...register('role')}
                    type="radio"
                    value="LOCATAIRE"
                    className="peer sr-only"
                  />
                  <div className="p-4 border-2 border-border rounded-lg cursor-pointer transition-all peer-checked:border-primary peer-checked:bg-primary/5">
                    <div className="text-center">
                      <span className="material-symbols-outlined text-3xl text-primary mb-2">person_search</span>
                      <h3 className="font-bold text-text">Locataire</h3>
                      <p className="text-sm text-text-muted mt-1">Je cherche un bien à louer ou acheter</p>
                    </div>
                  </div>
                </label>

                <label className="relative">
                  <input
                    {...register('role')}
                    type="radio"
                    value="BAILLEUR"
                    className="peer sr-only"
                  />
                  <div className="p-4 border-2 border-border rounded-lg cursor-pointer transition-all peer-checked:border-primary peer-checked:bg-primary/5">
                    <div className="text-center">
                      <span className="material-symbols-outlined text-3xl text-primary mb-2">home</span>
                      <h3 className="font-bold text-text">Bailleur</h3>
                      <p className="text-sm text-text-muted mt-1">Je mets un bien en location ou vente</p>
                    </div>
                  </div>
                </label>
              </div>
              {errors.role && (
                <p className="text-danger text-sm mt-2">{errors.role.message}</p>
              )}
            </div>

            {/* Personal Information */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Prénom
                </label>
                <input
                  {...register('prenom')}
                  type="text"
                  className="input"
                  placeholder="Jean"
                  disabled={isLoading}
                />
                {errors.prenom && (
                  <p className="text-danger text-sm mt-1">{errors.prenom.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Nom
                </label>
                <input
                  {...register('nom')}
                  type="text"
                  className="input"
                  placeholder="Mba"
                  disabled={isLoading}
                />
                {errors.nom && (
                  <p className="text-danger text-sm mt-1">{errors.nom.message}</p>
                )}
              </div>
            </div>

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
                Téléphone
              </label>
              <input
                {...register('telephone')}
                type="tel"
                className="input"
                placeholder="+241 XX XX XX XX"
                disabled={isLoading}
              />
              {errors.telephone && (
                <p className="text-danger text-sm mt-1">{errors.telephone.message}</p>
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

            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Confirmer le mot de passe
              </label>
              <input
                {...register('confirmPassword')}
                type="password"
                className="input"
                placeholder="••••••••"
                disabled={isLoading}
              />
              {errors.confirmPassword && (
                <p className="text-danger text-sm mt-1">{errors.confirmPassword.message}</p>
              )}
            </div>

            {/* Terms */}
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="terms"
                className="mt-1"
                required
              />
              <label htmlFor="terms" className="text-sm text-text-muted">
                J'accepte les{' '}
                <Link href="/conditions" className="text-primary hover:underline">
                  conditions générales d'utilisation
                </Link>{' '}
                et la{' '}
                <Link href="/confidentialite" className="text-primary hover:underline">
                  politique de confidentialité
                </Link>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading || !selectedRole}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Création du compte...' : 'Créer mon compte'}
            </button>
          </form>
        </div>

        {/* Login Link */}
        <div className="text-center mt-6">
          <p className="text-text-muted">
            Déjà un compte ?{' '}
            <Link href="/auth/login" className="text-primary font-bold hover:underline">
              Se connecter
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
