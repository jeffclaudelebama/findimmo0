'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useCurrentUser } from '@/hooks'
import { formatPrice } from '@/lib/utils'
import { mockProperties } from '@/lib/data'
import { Property } from '@/lib/types'

export default function ComparaisonPage() {
  const { user, isAuthenticated } = useCurrentUser()
  const [selectedProperties, setSelectedProperties] = useState<Property[]>([])
  const [showAddModal, setShowAddModal] = useState(false)
  const [availableProperties] = useState(mockProperties.slice(0, 6))

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text mb-4">Connectez-vous pour comparer des biens</h1>
          <Link href="/auth/login" className="btn-primary">
            Se connecter
          </Link>
        </div>
      </div>
    )
  }

  const addProperty = (property: Property) => {
    if (selectedProperties.length >= 3) {
      alert('Maximum 3 biens peuvent être comparés')
      return
    }
    
    if (!selectedProperties.find(p => p.id === property.id)) {
      setSelectedProperties(prev => [...prev, property])
    }
    setShowAddModal(false)
  }

  const removeProperty = (propertyId: string) => {
    setSelectedProperties(prev => prev.filter(p => p.id !== propertyId))
  }

  const clearComparison = () => {
    setSelectedProperties([])
  }

  const getComparisonData = () => {
    if (selectedProperties.length === 0) return null

    const criteria = [
      { key: 'type', label: 'Type de bien', getValue: (p: Property) => p.type },
      { key: 'transaction', label: 'Transaction', getValue: (p: Property) => p.transaction === 'louer' ? 'Location' : 'Vente' },
      { key: 'prix', label: 'Prix', getValue: (p: Property) => formatPrice(p.prix) + (p.transaction === 'louer' ? ' /mois' : '') },
      { key: 'surface', label: 'Surface', getValue: (p: Property) => `${p.surface} m²` },
      { key: 'chambres', label: 'Chambres', getValue: (p: Property) => p.chambres ? `${p.chambres} Ch.` : '-' },
      { key: 'sallesDeBain', label: 'Salles de bain', getValue: (p: Property) => p.sallesDeBain ? `${p.sallesDeBain} SdB` : '-' },
      { key: 'etat', label: 'État', getValue: (p: Property) => p.etat || '-' },
      { key: 'quartier', label: 'Quartier', getValue: (p: Property) => p.quartier },
      { key: 'ville', label: 'Ville', getValue: (p: Property) => p.ville },
      { key: 'prixM2', label: 'Prix/m²', getValue: (p: Property) => formatPrice(Math.round(p.prix / p.surface)) },
      { key: 'isNew', label: 'Nouveau', getValue: (p: Property) => p.isNew ? 'Oui' : 'Non' },
      { key: 'isPremium', label: 'Premium', getValue: (p: Property) => p.isPremium ? 'Oui' : 'Non' },
    ]

    return criteria.map(criterion => ({
      ...criterion,
      values: selectedProperties.map(p => criterion.getValue(p))
    }))
  }

  const getBestValue = (criterionKey: string, values: string[]) => {
    if (criterionKey === 'prix') {
      const numericValues = values.map(v => parseInt(v.replace(/[^0-9]/g, '')))
      const minIndex = numericValues.indexOf(Math.min(...numericValues))
      return minIndex
    }
    if (criterionKey === 'surface' || criterionKey === 'chambres' || criterionKey === 'sallesDeBain') {
      const numericValues = values.map(v => parseInt(v.replace(/[^0-9]/g, '')))
      const maxIndex = numericValues.indexOf(Math.max(...numericValues))
      return maxIndex
    }
    return -1
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/recherche" className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">arrow_back</span>
              <h1 className="text-xl font-bold text-primary font-display">Comparaison de biens</h1>
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-text-muted">
              {selectedProperties.length}/3 biens
            </span>
            <button
              onClick={() => setShowAddModal(true)}
              disabled={selectedProperties.length >= 3}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Ajouter un bien
            </button>
            {selectedProperties.length > 0 && (
              <button onClick={clearComparison} className="btn-secondary">
                Vider
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {selectedProperties.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-primary text-3xl">compare</span>
            </div>
            <h3 className="text-xl font-bold text-text mb-2">Comparez jusqu'à 3 biens</h3>
            <p className="text-text-muted mb-6">
              Sélectionnez des biens pour comparer leurs caractéristiques côte à côte.
            </p>
            <button onClick={() => setShowAddModal(true)} className="btn-primary">
              Ajouter des biens à comparer
            </button>
          </div>
        ) : (
          <>
            {/* Comparison Table */}
            <section className="overflow-x-auto">
              <table className="w-full bg-surface rounded-xl border border-border">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-4 font-medium text-text-muted">Caractéristiques</th>
                    {selectedProperties.map((property, index) => (
                      <th key={property.id} className="p-4 text-center min-w-[200px]">
                        <div className="space-y-2">
                          <div className="aspect-[4/3] w-full max-w-[150px] mx-auto rounded-lg overflow-hidden">
                            <img 
                              src={property.photos[0]} 
                              alt={property.titre}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <h4 className="font-bold text-sm text-text line-clamp-2">{property.titre}</h4>
                            <p className="text-xs text-text-muted">{property.ville}, {property.quartier}</p>
                            <p className="text-lg font-bold text-primary font-display">
                              {formatPrice(property.prix)}
                              {property.transaction === 'louer' && <span className="text-xs"> /mois</span>}
                            </p>
                          </div>
                          <button
                            onClick={() => removeProperty(property.id)}
                            className="text-danger hover:bg-danger/10 p-1 rounded transition-colors"
                          >
                            <span className="material-symbols-outlined">close</span>
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {getComparisonData()?.map((criterion, index) => {
                    const bestIndex = getBestValue(criterion.key, criterion.values)
                    return (
                      <tr key={criterion.key} className={`border-b border-border ${index % 2 === 0 ? 'bg-background' : ''}`}>
                        <td className="p-4 font-medium text-text">
                          {criterion.label}
                        </td>
                        {criterion.values.map((value, valueIndex) => (
                          <td 
                            key={valueIndex} 
                            className={`p-4 text-center ${
                              bestIndex === valueIndex ? 'bg-success/10 font-bold text-success' : ''
                            }`}
                          >
                            {value}
                            {bestIndex === valueIndex && (
                              <div className="text-xs text-success mt-1">Meilleur</div>
                            )}
                          </td>
                        ))}
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </section>

            {/* Action Buttons */}
            <section className="mt-8 flex justify-center gap-4">
              {selectedProperties.map((property) => (
                <Link
                  key={property.id}
                  href={`/bien/${property.id}`}
                  className="btn-primary"
                >
                  Voir {property.titre.split(' ')[0]}
                </Link>
              ))}
            </section>

            {/* Comparison Insights */}
            <section className="mt-12">
              <h3 className="text-xl font-bold text-text mb-6 font-display">Analyse comparative</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card p-6">
                  <h4 className="font-medium text-text mb-2">Meilleur rapport qualité/prix</h4>
                  <p className="text-2xl font-bold text-success font-display">
                    {selectedProperties.reduce((min, p) => p.prix / p.surface < min.prix / min.surface ? p : min).titre.split(' ')[0]}
                  </p>
                  <p className="text-sm text-text-muted">
                    {formatPrice(Math.round(selectedProperties.reduce((min, p) => p.prix / p.surface < min.prix / min.surface ? p : min).prix / selectedProperties.reduce((min, p) => p.prix / p.surface < min.prix / min.surface ? p : min).surface))} /m²
                  </p>
                </div>

                <div className="card p-6">
                  <h4 className="font-medium text-text mb-2">Le plus spacieux</h4>
                  <p className="text-2xl font-bold text-primary font-display">
                    {selectedProperties.reduce((max, p) => p.surface > max.surface ? p : max).titre.split(' ')[0]}
                  </p>
                  <p className="text-sm text-text-muted">
                    {selectedProperties.reduce((max, p) => p.surface > max.surface ? p : max).surface} m²
                  </p>
                </div>

                <div className="card p-6">
                  <h4 className="font-medium text-text mb-2">Le mieux situé</h4>
                  <p className="text-2xl font-bold text-accent font-display">
                    {selectedProperties.find(p => p.ville === 'Libreville')?.titre.split(' ')[0] || 'À définir'}
                  </p>
                  <p className="text-sm text-text-muted">
                    Centre de Libreville
                  </p>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Add Property Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-xl p-6 max-w-4xl w-full max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-text font-display">Ajouter des biens à comparer</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-2 hover:bg-primary/10 rounded-full transition-colors"
              >
                <span className="material-symbols-outlined text-primary">close</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {availableProperties.map((property) => {
                const isSelected = selectedProperties.some(p => p.id === property.id)
                return (
                  <div
                    key={property.id}
                    className={`card p-4 cursor-pointer transition-all ${
                      isSelected ? 'ring-2 ring-primary bg-primary/5' : 'hover:bg-primary/5'
                    }`}
                    onClick={() => !isSelected && addProperty(property)}
                  >
                    <div className="aspect-[4/3] rounded-lg overflow-hidden mb-3">
                      <img 
                        src={property.photos[0]} 
                        alt={property.titre}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h4 className="font-bold text-sm text-text line-clamp-1 mb-1">{property.titre}</h4>
                    <p className="text-xs text-text-muted mb-2">{property.ville}, {property.quartier}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-primary">
                        {formatPrice(property.prix)}
                        {property.transaction === 'louer' && <span className="text-xs"> /mois</span>}
                      </p>
                      {isSelected && (
                        <span className="text-success text-xs font-medium">Sélectionné</span>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="flex justify-end mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="btn-primary"
              >
                Terminer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
