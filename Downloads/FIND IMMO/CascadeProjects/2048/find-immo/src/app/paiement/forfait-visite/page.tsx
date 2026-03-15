'use client'

import { useState } from 'react'
import { useCurrentUser, useVisitPass } from '@/hooks'
import { formatPrice } from '@/lib/utils'
import { PaymentMethod } from '@/lib/types'

export default function ForfaitVisitePage() {
  const { user, isAuthenticated } = useCurrentUser()
  const { hasPass, needsPass } = useVisitPass()
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('stripe')
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState('')

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text mb-4">Connectez-vous pour continuer</h1>
          <a href="/auth/login" className="btn-primary">
            Se connecter
          </a>
        </div>
      </div>
    )
  }

  if (!needsPass) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text mb-4">Vous avez déjà un forfait actif !</h1>
          <a href="/dashboard/locataire" className="btn-primary">
            Retour au dashboard
          </a>
        </div>
      </div>
    )
  }

  const handlePayment = async () => {
    setIsProcessing(true)
    setError('')

    try {
      // Mock payment processing
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Simuler le succès du paiement
      window.location.href = '/paiement/succes?type=forfait-visite'
    } catch (err) {
      setError('Une erreur est survenue lors du paiement')
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/dashboard/locataire" className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">arrow_back</span>
              <h1 className="text-xl font-bold text-primary font-display">FIND Immo</h1>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="text-center mb-12">
          <div className="mb-6">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-primary text-4xl">event_available</span>
            </div>
            <h2 className="text-3xl font-bold text-text mb-4 font-display">
              Forfait Visites Illimitées
            </h2>
            <p className="text-text-muted text-lg">
              Accédez à toutes les visites de biens sans aucune limitation
            </p>
          </div>
        </section>

        {/* Pricing Card */}
        <section className="mb-12">
          <div className="bg-primary text-surface rounded-2xl p-8 shadow-xl">
            <div className="text-center mb-8">
              <div className="text-5xl font-black font-display mb-2">
                10.000 FCFA
              </div>
              <p className="text-lg opacity-90">paiement unique • à vie</p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-2xl">check_circle</span>
                <span className="text-lg">Visites illimitées jusqu'à signature</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-2xl">check_circle</span>
                <span className="text-lg">Accès à tous les biens sur la plateforme</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-2xl">check_circle</span>
                <span className="text-lg">Contact direct avec les propriétaires</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-2xl">check_circle</span>
                <span className="text-lg">Support prioritaire</span>
              </div>
            </div>

            {/* Comparison */}
            <div className="bg-surface/10 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">Sans forfait vs Avec forfait</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-bold mb-2">❌ Sans forfait</p>
                  <ul className="space-y-1 opacity-70">
                    <li>• 1 visite gratuite</li>
                    <li>• 5.000 FCFA par visite supplémentaire</li>
                    <li>• Contact limité</li>
                  </ul>
                </div>
                <div>
                  <p className="font-bold mb-2">✅ Avec forfait</p>
                  <ul className="space-y-1">
                    <li>• Visites illimitées</li>
                    <li>• Économie immédiate</li>
                    <li>• Contact direct</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Payment Methods */}
        <section className="mb-8">
          <h3 className="text-xl font-bold text-text mb-6 font-display">Choisissez votre moyen de paiement</h3>
          
          <div className="space-y-4">
            <label className="card p-4 cursor-pointer hover:bg-primary/5 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <input
                    type="radio"
                    name="payment"
                    value="stripe"
                    checked={selectedMethod === 'stripe'}
                    onChange={(e) => setSelectedMethod(e.target.value as PaymentMethod)}
                    className="w-4 h-4 text-primary"
                  />
                  <div className="w-12 h-8 bg-stripe rounded flex items-center justify-center">
                    <span className="text-white font-bold text-sm">Stripe</span>
                  </div>
                  <div>
                    <p className="font-medium text-text">Carte bancaire</p>
                    <p className="text-sm text-text-muted">Visa, Mastercard, etc.</p>
                  </div>
                </div>
              </div>
            </label>

            <label className="card p-4 cursor-pointer hover:bg-primary/5 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <input
                    type="radio"
                    name="payment"
                    value="paypal"
                    checked={selectedMethod === 'paypal'}
                    onChange={(e) => setSelectedMethod(e.target.value as PaymentMethod)}
                    className="w-4 h-4 text-primary"
                  />
                  <div className="w-12 h-8 bg-paypal rounded flex items-center justify-center">
                    <span className="text-white font-bold text-sm">PayPal</span>
                  </div>
                  <div>
                    <p className="font-medium text-text">PayPal</p>
                    <p className="text-sm text-text-muted">Paiement sécurisé</p>
                  </div>
                </div>
              </div>
            </label>

            <label className="card p-4 cursor-pointer hover:bg-primary/5 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <input
                    type="radio"
                    name="payment"
                    value="whatsapp"
                    checked={selectedMethod === 'whatsapp'}
                    onChange={(e) => setSelectedMethod(e.target.value as PaymentMethod)}
                    className="w-4 h-4 text-primary"
                  />
                  <div className="w-12 h-8 bg-whatsapp rounded flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-xl">chat</span>
                  </div>
                  <div>
                    <p className="font-medium text-text">WhatsApp Pay</p>
                    <p className="text-sm text-text-muted">Paiement via Mobile Money</p>
                  </div>
                </div>
              </div>
            </label>

            <label className="card p-4 cursor-pointer hover:bg-primary/5 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <input
                    type="radio"
                    name="payment"
                    value="virement"
                    checked={selectedMethod === 'virement'}
                    onChange={(e) => setSelectedMethod(e.target.value as PaymentMethod)}
                    className="w-4 h-4 text-primary"
                  />
                  <div className="w-12 h-8 bg-surface border border-border rounded flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-xl">account_balance</span>
                  </div>
                  <div>
                    <p className="font-medium text-text">Virement bancaire</p>
                    <p className="text-sm text-text-muted">Transfert traditionnel</p>
                  </div>
                </div>
              </div>
            </label>
          </div>
        </section>

        {/* Error Message */}
        {error && (
          <div className="bg-danger/10 text-danger p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Payment Button */}
        <section className="text-center">
          <button
            onClick={handlePayment}
            disabled={isProcessing}
            className="btn-primary text-lg px-12 py-4 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isProcessing ? 'Traitement en cours...' : `Payer 10.000 FCFA`}
          </button>
          
          <p className="text-sm text-text-muted mt-4">
            Paiement sécurisé • Remboursement 30 jours
          </p>
        </section>

        {/* Trust Badges */}
        <section className="mt-12 text-center">
          <div className="flex justify-center items-center gap-8 text-text-muted">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-success">verified</span>
              <span className="text-sm">Paiement sécurisé</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-success">lock</span>
              <span className="text-sm">Données protégées</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-success">support_agent</span>
              <span className="text-sm">Support 24/7</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
