'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { useCurrentUser } from '@/hooks'

export default function PaiementErreurPage() {
  const { user, isAuthenticated } = useCurrentUser()
  const searchParams = useSearchParams()
  const [errorCode, setErrorCode] = useState<string>('')
  const [errorMessage, setErrorMessage] = useState<string>('')

  useEffect(() => {
    const code = searchParams.get('code') || 'unknown'
    const message = searchParams.get('message') || 'Une erreur est survenue lors du paiement'
    setErrorCode(code)
    setErrorMessage(message)
  }, [searchParams])

  const getErrorInfo = () => {
    switch (errorCode) {
      case 'card_declined':
        return {
          title: 'Paiement refusé',
          message: 'Votre carte a été refusée. Vérifiez vos informations ou essayez une autre carte.',
          solution: 'Contactez votre banque ou utilisez une autre méthode de paiement.'
        }
      case 'insufficient_funds':
        return {
          title: 'Fonds insuffisants',
          message: 'Votre compte ne dispose pas de fonds suffisants.',
          solution: 'Vérifiez votre solde ou utilisez une autre méthode de paiement.'
        }
      case 'processing_error':
        return {
          title: 'Erreur de traitement',
          message: 'Une erreur technique est survenue lors du traitement.',
          solution: 'Veuillez réessayer dans quelques instants.'
        }
      case 'timeout':
        return {
          title: 'Délai d\'attente dépassé',
          message: 'Le paiement a pris trop de temps.',
          solution: 'Veuillez réessayer avec une connexion plus stable.'
        }
      default:
        return {
          title: 'Paiement échoué',
          message: errorMessage || 'Une erreur est survenue lors du paiement.',
          solution: 'Veuillez réessayer ou contacter le support si le problème persiste.'
        }
    }
  }

  const errorInfo = getErrorInfo()

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* Error Icon */}
        <div className="mb-8">
          <div className="w-20 h-20 bg-danger/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="material-symbols-outlined text-danger text-5xl">error</span>
          </div>
          <h1 className="text-3xl font-bold text-text mb-4 font-display">
            {errorInfo.title}
          </h1>
          <p className="text-lg text-text-muted mb-2">
            {errorInfo.message}
          </p>
          <p className="text-text-muted">
            {errorInfo.solution}
          </p>
        </div>

        {/* Error Details */}
        <div className="card p-6 mb-8 text-left">
          <h3 className="font-bold text-text mb-4">Informations sur l'erreur</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-text-muted">Code d'erreur</span>
              <span className="font-mono text-sm">{errorCode}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Date</span>
              <span>{new Date().toLocaleDateString('fr-FR')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Heure</span>
              <span>{new Date().toLocaleTimeString('fr-FR')}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Link 
            href="/paiement/forfait-visite" 
            className="btn-primary w-full"
          >
            Réessayer le paiement
          </Link>
          <Link href="/" className="btn-secondary w-full">
            Retour à l'accueil
          </Link>
        </div>

        {/* Support */}
        <div className="mt-8 p-4 bg-primary/5 rounded-lg">
          <h3 className="font-bold text-text mb-3">Besoin d'aide ?</h3>
          <p className="text-sm text-text-muted mb-4">
            Notre support client est disponible pour vous aider à résoudre ce problème.
          </p>
          <div className="flex justify-center items-center gap-4">
            <a 
              href="https://wa.me/24107440000" 
              className="flex items-center gap-2 bg-whatsapp text-surface px-4 py-2 rounded-full font-bold text-sm hover:opacity-90 transition-opacity"
            >
              <span className="material-symbols-outlined text-sm">chat</span>
              WhatsApp Support
            </a>
            <a 
              href="mailto:support@findimmo.ga" 
              className="flex items-center gap-2 bg-primary text-surface px-4 py-2 rounded-full font-bold text-sm hover:bg-primary-hover transition-colors"
            >
              <span className="material-symbols-outlined text-sm">email</span>
              Email Support
            </a>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-8 text-left">
          <h3 className="font-bold text-text mb-3">Questions fréquentes</h3>
          <div className="space-y-3">
            <details className="card p-3">
              <summary className="font-medium cursor-pointer">Pourquoi mon paiement a échoué ?</summary>
              <p className="text-sm text-text-muted mt-2">
                Plusieurs raisons peuvent expliquer un échec : fonds insuffisants, informations incorrectes, 
                ou problème technique avec la méthode de paiement.
              </p>
            </details>
            <details className="card p-3">
              <summary className="font-medium cursor-pointer">Mes informations sont-elles sécurisées ?</summary>
              <p className="text-sm text-text-muted mt-2">
                Oui, toutes les transactions sont cryptées et sécurisées. Nous ne stockons jamais 
                vos informations bancaires complètes.
              </p>
            </details>
            <details className="card p-3">
              <summary className="font-medium cursor-pointer">Puis-je essayer avec une autre méthode ?</summary>
              <p className="text-sm text-text-muted mt-2">
                Absolument ! Vous pouvez choisir parmi Stripe, PayPal, WhatsApp Pay ou virement bancaire.
              </p>
            </details>
          </div>
        </div>
      </div>
    </div>
  )
}
