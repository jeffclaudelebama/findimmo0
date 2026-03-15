'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { useCurrentUser } from '@/hooks'

export default function PaiementSuccesPage() {
  const { user, isAuthenticated } = useCurrentUser()
  const searchParams = useSearchParams()
  const [paymentType, setPaymentType] = useState<string>('')

  useEffect(() => {
    const type = searchParams.get('type') || 'forfait-visite'
    setPaymentType(type)
  }, [searchParams])

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text mb-4">Connectez-vous pour continuer</h1>
          <Link href="/auth/login" className="btn-primary">
            Se connecter
          </Link>
        </div>
      </div>
    )
  }

  const getSuccessMessage = () => {
    switch (paymentType) {
      case 'forfait-visite':
        return {
          title: 'Forfait Visites Activé !',
          message: 'Vous pouvez maintenant visiter tous les biens sans limitation.',
          description: 'Accédez à votre dashboard pour commencer à explorer les annonces.',
          icon: 'event_available'
        }
      case 'frais-agence':
        return {
          title: 'Paiement Confirmé !',
          message: 'Les frais d\'agence ont été réglés avec succès.',
          description: 'Votre transaction est maintenant validée.',
          icon: 'payments'
        }
      case 'premium':
        return {
          title: 'Compte Premium Activé !',
          message: 'Profitez de tous les avantages premium.',
          description: 'Accédez à votre dashboard bailleur.',
          icon: 'workspace_premium'
        }
      default:
        return {
          title: 'Paiement Réussi !',
          message: 'Votre paiement a été traité avec succès.',
          description: 'Merci pour votre confiance.',
          icon: 'check_circle'
        }
    }
  }

  const successInfo = getSuccessMessage()

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* Success Icon */}
        <div className="mb-8">
          <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="material-symbols-outlined text-success text-5xl">
              {successInfo.icon}
            </span>
          </div>
          <h1 className="text-3xl font-bold text-text mb-4 font-display">
            {successInfo.title}
          </h1>
          <p className="text-lg text-text-muted mb-2">
            {successInfo.message}
          </p>
          <p className="text-text-muted">
            {successInfo.description}
          </p>
        </div>

        {/* Transaction Details */}
        <div className="card p-6 mb-8 text-left">
          <h3 className="font-bold text-text mb-4">Détails de la transaction</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-text-muted">Référence</span>
              <span className="font-mono text-sm">REF-LBV-{Date.now().toString(36).toUpperCase()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Date</span>
              <span>{new Date().toLocaleDateString('fr-FR')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Statut</span>
              <span className="badge-success">Confirmé</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Montant</span>
              <span className="font-bold text-primary font-display">
                {paymentType === 'forfait-visite' ? '10.000 FCFA' : 'À définir'}
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Link 
            href={user.role === 'LOCATAIRE' ? '/dashboard/locataire' : '/dashboard/bailleur'} 
            className="btn-primary w-full"
          >
            Accéder au dashboard
          </Link>
          <Link href="/" className="btn-secondary w-full">
            Retour à l'accueil
          </Link>
        </div>

        {/* Support */}
        <div className="mt-8 text-center">
          <p className="text-sm text-text-muted mb-2">
            Besoin d'aide ? Contactez notre support
          </p>
          <div className="flex justify-center items-center gap-4">
            <a 
              href="https://wa.me/24107440000" 
              className="flex items-center gap-1 text-whatsapp hover:underline text-sm"
            >
              <span className="material-symbols-outlined text-sm">chat</span>
              WhatsApp
            </a>
            <a 
              href="mailto:contact@findimmo.ga" 
              className="flex items-center gap-1 text-primary hover:underline text-sm"
            >
              <span className="material-symbols-outlined text-sm">email</span>
              Email
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
