'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useCurrentUser, useVisitPass } from '@/hooks'
import { formatDate, formatPrice } from '@/lib/utils'
import { mockProperties } from '@/lib/data'
import { VisitRequest, VisitStatus } from '@/lib/types'

// Mock visit requests data
const mockVisitRequests: VisitRequest[] = [
  {
    id: '1',
    bienId: '1',
    bienTitre: 'Appartement F4 moderne - Angondjé',
    bienPhoto: mockProperties[0].photos[0],
    locataireId: 'locataire1',
    locataireNom: 'Marie Ondo',
    locataireTelephone: '+241066112233',
    dateSouhaitee: '2024-01-25',
    heureSouhaitee: '14:00',
    message: 'Bonjour, je suis très intéressé par votre appartement. Je souhaiterais le visiter pour vérifier si il correspond à mes besoins.',
    statut: 'en_attente',
    createdAt: '2024-01-20T10:00:00Z'
  },
  {
    id: '2',
    bienId: '2',
    bienTitre: 'Terrain titré 600m² - Ntoum',
    bienPhoto: mockProperties[1].photos[0],
    locataireId: 'locataire1',
    locataireNom: 'Marie Ondo',
    locataireTelephone: '+241066112233',
    dateSouhaitee: '2024-01-23',
    heureSouhaitee: '10:00',
    message: 'Je souhaite visiter ce terrain pour un projet de construction.',
    statut: 'confirme',
    createdAt: '2024-01-19T15:30:00Z'
  },
  {
    id: '3',
    bienId: '3',
    bienTitre: 'Villa Basse - Port-Gentil',
    bienPhoto: mockProperties[2].photos[0],
    locataireId: 'locataire2',
    locataireNom: 'Jean Mba',
    locataireTelephone: '+241077722233',
    dateSouhaitee: '2024-01-22',
    heureSouhaitee: '16:00',
    message: 'Bonjour, je viens de voir votre annonce en ligne et j\'aimerais visiter la villa.',
    statut: 'refuse',
    motifRefus: 'Le bien n\'est plus disponible',
    createdAt: '2024-01-18T09:00:00Z'
  }
]

export default function VisitesPage() {
  const { user, isAuthenticated } = useCurrentUser()
  const { hasPass, needsPass } = useVisitPass()
  const [activeTab, setActiveTab] = useState<'en_attente' | 'confirme' | 'refuse' | 'reporte' | 'toutes'>('toutes')
  const [selectedVisit, setSelectedVisit] = useState<VisitRequest | null>(null)
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [newVisitRequest, setNewVisitRequest] = useState({
    bienId: '',
    dateSouhaitee: '',
    heureSouhaitee: '',
    message: ''
  })

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text mb-4">Connectez-vous pour gérer vos visites</h1>
          <Link href="/auth/login" className="btn-primary">
            Se connecter
          </Link>
        </div>
      </div>
    )
  }

  // Filter visits based on user role and tab
  const userVisits = mockVisitRequests.filter(visit => {
    if (user.role === 'LOCATAIRE') {
      return visit.locataireId === user.id
    } else if (user.role === 'BAILLEUR' || user.role === 'ADMIN') {
      return mockProperties.some(p => p.bailleurId === user.id && p.id === visit.bienId)
    }
    return false
  })

  const filteredVisits = activeTab === 'toutes' 
    ? userVisits 
    : userVisits.filter(visit => visit.statut === activeTab)

  const updateVisitStatus = (visitId: string, newStatus: VisitStatus, motifRefus?: string) => {
    // Mock update visit status
    console.log('Updating visit:', visitId, newStatus, motifRefus)
  }

  const createVisitRequest = () => {
    // Mock create visit request
    console.log('Creating visit request:', newVisitRequest)
    setShowScheduleModal(false)
    setNewVisitRequest({ bienId: '', dateSouhaitee: '', heureSouhaitee: '', message: '' })
  }

  const getStatusColor = (status: VisitStatus) => {
    switch (status) {
      case 'en_attente': return 'bg-warning'
      case 'confirme': return 'bg-success'
      case 'refuse': return 'bg-danger'
      case 'reporte': return 'bg-primary'
      default: return 'bg-surface'
    }
  }

  const getStatusLabel = (status: VisitStatus) => {
    switch (status) {
      case 'en_attente': return 'En attente'
      case 'confirme': return 'Confirmée'
      case 'refuse': return 'Refusée'
      case 'reporte': return 'Reportée'
      default: return status
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href={user.role === 'LOCATAIRE' ? '/dashboard/locataire' : '/dashboard/bailleur'} className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">arrow_back</span>
              <h1 className="text-xl font-bold text-primary font-display">Gestion des visites</h1>
            </Link>
          </div>
          {user.role === 'LOCATAIRE' && (
            <button
              onClick={() => setShowScheduleModal(true)}
              className="btn-primary"
              disabled={needsPass}
            >
              {needsPass ? 'Forfait requis' : 'Planifier une visite'}
            </button>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Visit Pass Banner */}
        {needsPass && user.role === 'LOCATAIRE' && (
          <div className="bg-primary/10 border-2 border-primary/20 rounded-xl p-6 mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-primary mb-2 font-display">
                  Forfait Visites requis
                </h3>
                <p className="text-text-muted mb-4">
                  Pour planifier des visites, vous devez avoir le forfait visites illimitées.
                </p>
                <div className="flex items-center gap-4">
                  <span className="text-xl font-bold text-primary font-display">10.000 FCFA</span>
                  <span className="text-sm text-text-muted">paiement unique</span>
                </div>
              </div>
              <Link href="/paiement/forfait-visite" className="btn-primary">
                Acheter maintenant
              </Link>
            </div>
          </div>
        )}

        {/* Stats */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card p-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-warning text-3xl">schedule</span>
              <div>
                <p className="text-2xl font-bold text-text font-display">
                  {userVisits.filter(v => v.statut === 'en_attente').length}
                </p>
                <p className="text-sm text-text-muted">En attente</p>
              </div>
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-success text-3xl">check_circle</span>
              <div>
                <p className="text-2xl font-bold text-text font-display">
                  {userVisits.filter(v => v.statut === 'confirme').length}
                </p>
                <p className="text-sm text-text-muted">Confirmées</p>
              </div>
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-danger text-3xl">cancel</span>
              <div>
                <p className="text-2xl font-bold text-text font-display">
                  {userVisits.filter(v => v.statut === 'refuse').length}
                </p>
                <p className="text-sm text-text-muted">Refusées</p>
              </div>
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-3xl">event</span>
              <div>
                <p className="text-2xl font-bold text-text font-display">{userVisits.length}</p>
                <p className="text-sm text-text-muted">Total</p>
              </div>
            </div>
          </div>
        </section>

        {/* Tabs */}
        <section className="mb-6">
          <div className="flex gap-4 border-b border-border overflow-x-auto">
            {(['toutes', 'en_attente', 'confirme', 'refuse', 'reporte'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 px-1 font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-text-muted hover:text-text'
                }`}
              >
                {tab === 'toutes' && 'Toutes'}
                {tab === 'en_attente' && `En attente (${userVisits.filter(v => v.statut === 'en_attente').length})`}
                {tab === 'confirme' && `Confirmées (${userVisits.filter(v => v.statut === 'confirme').length})`}
                {tab === 'refuse' && `Refusées (${userVisits.filter(v => v.statut === 'refuse').length})`}
                {tab === 'reporte' && `Reportées (${userVisits.filter(v => v.statut === 'reporte').length})`}
              </button>
            ))}
          </div>
        </section>

        {/* Visits List */}
        <section>
          {filteredVisits.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="material-symbols-outlined text-primary text-3xl">event_busy</span>
              </div>
              <h3 className="text-xl font-bold text-text mb-2">
                {activeTab === 'toutes' ? 'Aucune visite' : `Aucune visite ${getStatusLabel(activeTab as VisitStatus).toLowerCase()}`}
              </h3>
              <p className="text-text-muted mb-6">
                {user.role === 'LOCATAIRE' 
                  ? 'Commencez par planifier votre première visite.'
                  : 'Vous n\'avez aucune demande de visite pour le moment.'}
              </p>
              {user.role === 'LOCATAIRE' && !needsPass && (
                <button onClick={() => setShowScheduleModal(true)} className="btn-primary">
                  Planifier une visite
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredVisits.map((visit) => (
                <div key={visit.id} className="card p-6">
                  <div className="flex items-start gap-4">
                    {/* Property Image */}
                    <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                      <img 
                        src={visit.bienPhoto} 
                        alt={visit.bienTitre}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Visit Info */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-bold text-lg text-text mb-1">{visit.bienTitre}</h3>
                          <div className="flex items-center gap-4 text-sm text-text-muted mb-2">
                            <div className="flex items-center gap-1">
                              <span className="material-symbols-outlined text-sm">calendar_today</span>
                              <span>{formatDate(visit.dateSouhaitee)}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <span className="material-symbols-outlined text-sm">schedule</span>
                              <span>{visit.heureSouhaitee}</span>
                            </div>
                          </div>
                        </div>
                        <span className={`badge-primary ${getStatusColor(visit.statut)}`}>
                          {getStatusLabel(visit.statut)}
                        </span>
                      </div>

                      {/* Contact Info */}
                      <div className="flex items-center gap-2 text-sm text-text-muted mb-3">
                        <span className="material-symbols-outlined text-sm">person</span>
                        <span>
                          {user.role === 'LOCATAIRE' ? 'Propriétaire' : visit.locataireNom}
                        </span>
                        <span>•</span>
                        <span>{user.role === 'LOCATAIRE' ? 'À contacter' : visit.locataireTelephone}</span>
                      </div>

                      {/* Message */}
                      {visit.message && (
                        <div className="bg-background p-3 rounded-lg mb-3">
                          <p className="text-sm text-text">{visit.message}</p>
                        </div>
                      )}

                      {/* Refusal Reason */}
                      {visit.statut === 'refuse' && visit.motifRefus && (
                        <div className="bg-danger/10 text-danger p-3 rounded-lg mb-3">
                          <p className="text-sm font-medium mb-1">Motif du refus:</p>
                          <p className="text-sm">{visit.motifRefus}</p>
                        </div>
                      )}

                      {/* Actions */}
                      <div className="flex gap-3">
                        <Link href={`/bien/${visit.bienId}`} className="btn-secondary text-sm">
                          Voir l'annonce
                        </Link>
                        
                        {user.role === 'BAILLEUR' && visit.statut === 'en_attente' && (
                          <>
                            <button
                              onClick={() => updateVisitStatus(visit.id, 'confirme')}
                              className="btn-success text-sm"
                            >
                              Accepter
                            </button>
                            <button
                              onClick={() => updateVisitStatus(visit.id, 'refuse', 'Indisponible à cette date')}
                              className="btn-danger text-sm"
                            >
                              Refuser
                            </button>
                            <button
                              onClick={() => updateVisitStatus(visit.id, 'reporte')}
                              className="btn-secondary text-sm"
                            >
                              Reporter
                            </button>
                          </>
                        )}

                        {user.role === 'LOCATAIRE' && visit.statut === 'confirme' && (
                          <button className="btn-accent text-sm">
                            Contacter le propriétaire
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Schedule Visit Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-xl p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-text mb-4 font-display">Planifier une visite</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">Sélectionner un bien</label>
                <select
                  value={newVisitRequest.bienId}
                  onChange={(e) => setNewVisitRequest(prev => ({ ...prev, bienId: e.target.value }))}
                  className="input"
                >
                  <option value="">Choisir un bien...</option>
                  {mockProperties.slice(0, 3).map(property => (
                    <option key={property.id} value={property.id}>
                      {property.titre} - {formatPrice(property.prix)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Date souhaitée</label>
                <input
                  type="date"
                  value={newVisitRequest.dateSouhaitee}
                  onChange={(e) => setNewVisitRequest(prev => ({ ...prev, dateSouhaitee: e.target.value }))}
                  className="input"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Heure souhaitée</label>
                <select
                  value={newVisitRequest.heureSouhaitee}
                  onChange={(e) => setNewVisitRequest(prev => ({ ...prev, heureSouhaitee: e.target.value }))}
                  className="input"
                >
                  <option value="">Choisir une heure...</option>
                  {['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'].map(time => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Message (optionnel)</label>
                <textarea
                  value={newVisitRequest.message}
                  onChange={(e) => setNewVisitRequest(prev => ({ ...prev, message: e.target.value }))}
                  className="input"
                  rows={3}
                  placeholder="Précisez vos disponibilités ou questions..."
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowScheduleModal(false)}
                className="btn-secondary"
              >
                Annuler
              </button>
              <button
                onClick={createVisitRequest}
                disabled={!newVisitRequest.bienId || !newVisitRequest.dateSouhaitee || !newVisitRequest.heureSouhaitee}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Envoyer la demande
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
