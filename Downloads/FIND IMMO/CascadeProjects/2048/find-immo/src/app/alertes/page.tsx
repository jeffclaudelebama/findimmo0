'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useCurrentUser } from '@/hooks'
import { formatDate } from '@/lib/utils'
import { mockProperties } from '@/lib/data'
import { Alert, SearchFilters, TransactionType, PropertyType } from '@/lib/types'
import { VILLES_GABON, TYPES_BIEN } from '@/lib/constants'

// Mock alerts data
const mockAlerts: Alert[] = [
  {
    id: '1',
    userId: 'locataire1',
    filters: {
      transaction: 'louer',
      type: 'appartement',
      ville: 'Libreville',
      prixMax: 500000,
      chambresMin: 3,
      sortBy: 'recents'
    },
    frequence: 'quotidien',
    isActive: true,
    createdAt: '2024-01-15T00:00:00Z'
  },
  {
    id: '2',
    userId: 'locataire1',
    filters: {
      transaction: 'vendre',
      type: 'terrain',
      ville: 'Port-Gentil',
      prixMax: 20000000,
      surfaceMin: 500,
      sortBy: 'prix_asc'
    },
    frequence: 'hebdomadaire',
    isActive: true,
    createdAt: '2024-01-10T00:00:00Z'
  },
  {
    id: '3',
    userId: 'locataire1',
    filters: {
      transaction: 'louer',
      type: 'villa',
      ville: 'Libreville',
      quartier: 'Angondjé',
      prixMax: 1000000,
      chambresMin: 4,
      sortBy: 'recents'
    },
    frequence: 'instantane',
    isActive: false,
    createdAt: '2024-01-08T00:00:00Z'
  }
]

// Mock new properties matching alerts
const getNewPropertiesForAlert = (alert: Alert) => {
  return mockProperties.filter(property => {
    const filters = alert.filters
    
    // Transaction type
    if (filters.transaction && property.transaction !== filters.transaction) return false
    
    // Property type
    if (filters.type && property.type !== filters.type) return false
    
    // City
    if (filters.ville && property.ville !== filters.ville) return false
    
    // Neighborhood
    if (filters.quartier && property.quartier !== filters.quartier) return false
    
    // Price
    if (filters.prixMax && property.prix > filters.prixMax) return false
    if (filters.prixMin && property.prix < filters.prixMin) return false
    
    // Surface
    if (filters.surfaceMin && property.surface < filters.surfaceMin) return false
    if (filters.surfaceMax && property.surface > filters.surfaceMax) return false
    
    // Bedrooms
    if (filters.chambresMin && (!property.chambres || property.chambres < filters.chambresMin)) return false
    
    return true
  }).slice(0, 3) // Mock new properties
}

export default function AlertesPage() {
  const { user, isAuthenticated } = useCurrentUser()
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newAlert, setNewAlert] = useState<Partial<Alert>>({
    filters: {},
    frequence: 'quotidien',
    isActive: true
  })
  const [editingAlert, setEditingAlert] = useState<string | null>(null)

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text mb-4">Connectez-vous pour gérer vos alertes</h1>
          <Link href="/auth/login" className="btn-primary">
            Se connecter
          </Link>
        </div>
      </div>
    )
  }

  const createAlert = () => {
    const alert: Alert = {
      id: Date.now().toString(),
      userId: user.id,
      filters: newAlert.filters as SearchFilters,
      frequence: newAlert.frequence || 'quotidien',
      isActive: newAlert.isActive ?? true,
      createdAt: new Date().toISOString()
    }
    
    setAlerts(prev => [...prev, alert])
    setShowCreateModal(false)
    setNewAlert({ filters: {}, frequence: 'quotidien', isActive: true })
  }

  const updateAlert = (alertId: string, updates: Partial<Alert>) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, ...updates } : alert
    ))
    setEditingAlert(null)
  }

  const deleteAlert = (alertId: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId))
  }

  const getFrequencyLabel = (frequence: string) => {
    switch (frequence) {
      case 'instantane': return 'Instantané'
      case 'quotidien': return 'Quotidien'
      case 'hebdomadaire': return 'Hebdomadaire'
      default: return frequence
    }
  }

  const getAlertDescription = (filters: SearchFilters) => {
    const parts = []
    
    if (filters.transaction) {
      parts.push(filters.transaction === 'louer' ? 'Location' : 'Vente')
    }
    
    if (filters.type) {
      const typeInfo = TYPES_BIEN.find(t => t.value === filters.type)
      parts.push(typeInfo?.label || filters.type)
    }
    
    if (filters.ville) {
      parts.push(`à ${filters.ville}`)
    }
    
    if (filters.quartier) {
      parts.push(`quartier ${filters.quartier}`)
    }
    
    if (filters.prixMax) {
      parts.push(`max ${filters.prixMax.toLocaleString()} FCFA`)
    }
    
    if (filters.chambresMin) {
      parts.push(`${filters.chambresMin}+ chambres`)
    }
    
    return parts.length > 0 ? parts.join(' ') : 'Tous les biens'
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/dashboard/locataire" className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">arrow_back</span>
              <h1 className="text-xl font-bold text-primary font-display">Alertes immobilières</h1>
            </Link>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="btn-primary"
          >
            Créer une alerte
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card p-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-3xl">notifications</span>
              <div>
                <p className="text-2xl font-bold text-text font-display">{alerts.length}</p>
                <p className="text-sm text-text-muted">Alertes actives</p>
              </div>
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-success text-3xl">new_releases</span>
              <div>
                <p className="text-2xl font-bold text-text font-display">
                  {alerts.filter(a => a.isActive).reduce((sum, alert) => sum + getNewPropertiesForAlert(alert).length, 0)}
                </p>
                <p className="text-sm text-text-muted">Nouveaux biens</p>
              </div>
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-accent text-3xl">email</span>
              <div>
                <p className="text-2xl font-bold text-text font-display">
                  {alerts.filter(a => a.isActive && a.frequence === 'quotidien').length}
                </p>
                <p className="text-sm text-text-muted">Alertes quotidiennes</p>
              </div>
            </div>
          </div>
        </section>

        {/* Alerts List */}
        <section>
          {alerts.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="material-symbols-outlined text-primary text-3xl">notifications_off</span>
              </div>
              <h3 className="text-xl font-bold text-text mb-2">Aucune alerte</h3>
              <p className="text-text-muted mb-6">
                Créez des alertes pour être informé des nouvelles annonces correspondant à vos critères.
              </p>
              <button onClick={() => setShowCreateModal(true)} className="btn-primary">
                Créer votre première alerte
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {alerts.map((alert) => {
                const newProperties = getNewPropertiesForAlert(alert)
                return (
                  <div key={alert.id} className="card p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-bold text-lg text-text">
                            {getAlertDescription(alert.filters)}
                          </h3>
                          <span className={`badge-primary ${
                            alert.isActive ? 'bg-success' : 'bg-surface'
                          }`}>
                            {alert.isActive ? 'Active' : 'Inactive'}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-text-muted mb-3">
                          <div className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-sm">schedule</span>
                            <span>{getFrequencyLabel(alert.frequence)}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-sm">calendar_today</span>
                            <span>Créée le {formatDate(alert.createdAt)}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <button
                          onClick={() => setEditingAlert(alert.id)}
                          className="p-2 hover:bg-primary/10 rounded-full transition-colors"
                        >
                          <span className="material-symbols-outlined text-primary">edit</span>
                        </button>
                        <button
                          onClick={() => updateAlert(alert.id, { isActive: !alert.isActive })}
                          className={`p-2 rounded-full transition-colors ${
                            alert.isActive ? 'hover:bg-warning/10' : 'hover:bg-success/10'
                          }`}
                        >
                          <span className={`material-symbols-outlined ${
                            alert.isActive ? 'text-warning' : 'text-success'
                          }`}>
                            {alert.isActive ? 'pause' : 'play_arrow'}
                          </span>
                        </button>
                        <button
                          onClick={() => deleteAlert(alert.id)}
                          className="p-2 hover:bg-danger/10 rounded-full transition-colors"
                        >
                          <span className="material-symbols-outlined text-danger">delete</span>
                        </button>
                      </div>
                    </div>

                    {/* New Properties */}
                    {newProperties.length > 0 && (
                      <div className="bg-success/10 border border-success/20 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-medium text-success">
                            {newProperties.length} nouveau{newProperties.length > 1 ? 'x' : ''} bien{newProperties.length > 1 ? 'x' : ''} trouvé{newProperties.length > 1 ? 's' : ''}
                          </h4>
                          <Link href="/recherche" className="text-success text-sm hover:underline">
                            Voir tout
                          </Link>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {newProperties.map((property) => (
                            <div key={property.id} className="bg-surface p-3 rounded-lg">
                              <div className="flex gap-3">
                                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                                  <img 
                                    src={property.photos[0]} 
                                    alt={property.titre}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <h5 className="font-medium text-text text-sm line-clamp-1">
                                    {property.titre}
                                  </h5>
                                  <p className="text-xs text-text-muted mb-1">
                                    {property.ville}, {property.quartier}
                                  </p>
                                  <p className="text-sm font-bold text-primary">
                                    {property.prix.toLocaleString()} FCFA
                                    {property.transaction === 'louer' && <span className="text-xs"> /mois</span>}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </section>
      </main>

      {/* Create/Edit Alert Modal */}
      {(showCreateModal || editingAlert) && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold text-text mb-6 font-display">
              {editingAlert ? 'Modifier l\'alerte' : 'Créer une alerte'}
            </h3>
            
            <div className="space-y-4">
              {/* Transaction Type */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">Type de transaction</label>
                <select
                  value={newAlert.filters?.transaction || ''}
                  onChange={(e) => setNewAlert(prev => ({
                    ...prev,
                    filters: { ...prev.filters, transaction: (e.target.value || undefined) as TransactionType | undefined }
                  }))}
                  className="input"
                >
                  <option value="">Indifférent</option>
                  <option value="louer">Location</option>
                  <option value="vendre">Vente</option>
                </select>
              </div>

              {/* Property Type */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">Type de bien</label>
                <select
                  value={newAlert.filters?.type || ''}
                  onChange={(e) => setNewAlert(prev => ({
                    ...prev,
                    filters: { ...prev.filters, type: (e.target.value || undefined) as PropertyType | undefined }
                  }))}
                  className="input"
                >
                  <option value="">Indifférent</option>
                  {TYPES_BIEN.map(type => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
                </select>
              </div>

              {/* City */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">Ville</label>
                <select
                  value={newAlert.filters?.ville || ''}
                  onChange={(e) => setNewAlert(prev => ({
                    ...prev,
                    filters: { ...prev.filters, ville: e.target.value || undefined }
                  }))}
                  className="input"
                >
                  <option value="">Toutes les villes</option>
                  {VILLES_GABON.map(ville => (
                    <option key={ville} value={ville}>{ville}</option>
                  ))}
                </select>
              </div>

              {/* Neighborhood */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">Quartier</label>
                <input
                  type="text"
                  value={newAlert.filters?.quartier || ''}
                  onChange={(e) => setNewAlert(prev => ({
                    ...prev,
                    filters: { ...prev.filters, quartier: e.target.value || undefined }
                  }))}
                  placeholder="Ex: Angondjé"
                  className="input"
                />
              </div>

              {/* Price Range */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Prix max (FCFA)</label>
                  <input
                    type="number"
                    value={newAlert.filters?.prixMax || ''}
                    onChange={(e) => setNewAlert(prev => ({
                      ...prev,
                      filters: { ...prev.filters, prixMax: e.target.value ? parseInt(e.target.value) : undefined }
                    }))}
                    placeholder="500000"
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Chambres min</label>
                  <select
                    value={newAlert.filters?.chambresMin || ''}
                    onChange={(e) => setNewAlert(prev => ({
                      ...prev,
                      filters: { ...prev.filters, chambresMin: e.target.value ? parseInt(e.target.value) : undefined }
                    }))}
                    className="input"
                  >
                    <option value="">Indifférent</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4+</option>
                  </select>
                </div>
              </div>

              {/* Frequency */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">Fréquence de notification</label>
                <select
                  value={newAlert.frequence || 'quotidien'}
                  onChange={(e) => setNewAlert(prev => ({ ...prev, frequence: e.target.value as any }))}
                  className="input"
                >
                  <option value="instantane">Instantané</option>
                  <option value="quotidien">Quotidien</option>
                  <option value="hebdomadaire">Hebdomadaire</option>
                </select>
              </div>

              {/* Active Status */}
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="active"
                  checked={newAlert.isActive ?? true}
                  onChange={(e) => setNewAlert(prev => ({ ...prev, isActive: e.target.checked }))}
                  className="w-4 h-4 text-primary"
                />
                <label htmlFor="active" className="text-sm font-medium text-text">
                  Activer cette alerte
                </label>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setShowCreateModal(false)
                  setEditingAlert(null)
                  setNewAlert({ filters: {}, frequence: 'quotidien', isActive: true })
                }}
                className="btn-secondary"
              >
                Annuler
              </button>
              <button
                onClick={() => {
                  if (editingAlert) {
                    updateAlert(editingAlert, newAlert as Alert)
                  } else {
                    createAlert()
                  }
                }}
                className="btn-primary"
              >
                {editingAlert ? 'Mettre à jour' : 'Créer l\'alerte'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
