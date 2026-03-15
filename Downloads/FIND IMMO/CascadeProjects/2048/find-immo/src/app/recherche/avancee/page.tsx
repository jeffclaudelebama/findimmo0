'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useCurrentUser } from '@/hooks'
import { formatPrice } from '@/lib/utils'
import { mockProperties } from '@/lib/data'
import { Property, PropertyType, TransactionType, SearchFilters } from '@/lib/types'
import { QUARTIERS_LIBREVILLE, VILLES_GABON, TYPES_BIEN } from '@/lib/constants'

export default function RechercheAvanceePage() {
  const { user, isAuthenticated } = useCurrentUser()
  const [filters, setFilters] = useState<SearchFilters>({
    transaction: undefined,
    type: undefined,
    ville: '',
    quartier: '',
    prixMin: undefined,
    prixMax: undefined,
    surfaceMin: undefined,
    surfaceMax: undefined,
    chambresMin: undefined,
    sortBy: 'recents'
  })
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false)
  const [searchResults, setSearchResults] = useState<Property[]>([])
  const [isSearching, setIsSearching] = useState(false)

  // Apply filters to properties
  useEffect(() => {
    setIsSearching(true)
    
    const filtered = mockProperties.filter(property => {
      // Transaction type
      if (filters.transaction && property.transaction !== filters.transaction) return false
      
      // Property type
      if (filters.type && property.type !== filters.type) return false
      
      // City
      if (filters.ville && !property.ville.toLowerCase().includes(filters.ville.toLowerCase())) return false
      
      // Neighborhood
      if (filters.quartier && !property.quartier.toLowerCase().includes(filters.quartier.toLowerCase())) return false
      
      // Price range
      if (filters.prixMin && property.prix < filters.prixMin) return false
      if (filters.prixMax && property.prix > filters.prixMax) return false
      
      // Surface range
      if (filters.surfaceMin && property.surface < filters.surfaceMin) return false
      if (filters.surfaceMax && property.surface > filters.surfaceMax) return false
      
      // Bedrooms
      if (filters.chambresMin && (!property.chambres || property.chambres < filters.chambresMin)) return false
      
      return true
    })

    // Sort results
    const sorted = filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'prix_asc':
          return a.prix - b.prix
        case 'prix_desc':
          return b.prix - a.prix
        case 'surface':
          return b.surface - a.surface
        case 'recents':
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      }
    })

    setSearchResults(sorted)
    setTimeout(() => setIsSearching(false), 300)
  }, [filters])

  const updateFilter = (key: keyof SearchFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const clearFilters = () => {
    setFilters({
      transaction: undefined,
      type: undefined,
      ville: '',
      quartier: '',
      prixMin: undefined,
      prixMax: undefined,
      surfaceMin: undefined,
      surfaceMax: undefined,
      chambresMin: undefined,
      sortBy: 'recents'
    })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/recherche" className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">arrow_back</span>
              <h1 className="text-xl font-bold text-primary font-display">Recherche avancée</h1>
            </Link>
          </div>
          {isAuthenticated && (
            <Link href="/dashboard/locataire" className="btn-secondary">
              Dashboard
            </Link>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Search Filters */}
        <section className="card p-6 mb-8">
          <h2 className="text-xl font-bold text-text mb-6 font-display">Critères de recherche</h2>
          
          {/* Basic Filters */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {/* Transaction Type */}
            <div>
              <label className="block text-sm font-medium text-text mb-2">Type de transaction</label>
              <select
                value={filters.transaction || ''}
                onChange={(e) => updateFilter('transaction', e.target.value || undefined)}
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
                value={filters.type || ''}
                onChange={(e) => updateFilter('type', e.target.value || undefined)}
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
                value={filters.ville}
                onChange={(e) => updateFilter('ville', e.target.value)}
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
                value={filters.quartier}
                onChange={(e) => updateFilter('quartier', e.target.value)}
                placeholder="Ex: Angondjé"
                className="input"
              />
            </div>
          </div>

          {/* Advanced Filters Toggle */}
          <button
            onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
            className="flex items-center gap-2 text-primary font-medium mb-4 hover:underline"
          >
            <span className="material-symbols-outlined">tune</span>
            {showAdvancedFilters ? 'Masquer' : 'Afficher'} les filtres avancés
          </button>

          {/* Advanced Filters */}
          {showAdvancedFilters && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-4 border-t border-border">
              {/* Price Range */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">Prix minimum (FCFA)</label>
                <input
                  type="number"
                  value={filters.prixMin || ''}
                  onChange={(e) => updateFilter('prixMin', e.target.value ? parseInt(e.target.value) : undefined)}
                  placeholder="100000"
                  className="input"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Prix maximum (FCFA)</label>
                <input
                  type="number"
                  value={filters.prixMax || ''}
                  onChange={(e) => updateFilter('prixMax', e.target.value ? parseInt(e.target.value) : undefined)}
                  placeholder="500000"
                  className="input"
                />
              </div>

              {/* Surface Range */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">Surface minimum (m²)</label>
                <input
                  type="number"
                  value={filters.surfaceMin || ''}
                  onChange={(e) => updateFilter('surfaceMin', e.target.value ? parseInt(e.target.value) : undefined)}
                  placeholder="50"
                  className="input"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Surface maximum (m²)</label>
                <input
                  type="number"
                  value={filters.surfaceMax || ''}
                  onChange={(e) => updateFilter('surfaceMax', e.target.value ? parseInt(e.target.value) : undefined)}
                  placeholder="200"
                  className="input"
                />
              </div>

              {/* Bedrooms */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">Nombre de chambres minimum</label>
                <select
                  value={filters.chambresMin || ''}
                  onChange={(e) => updateFilter('chambresMin', e.target.value ? parseInt(e.target.value) : undefined)}
                  className="input"
                >
                  <option value="">Indifférent</option>
                  <option value="1">1 chambre</option>
                  <option value="2">2 chambres</option>
                  <option value="3">3 chambres</option>
                  <option value="4">4 chambres</option>
                  <option value="5">5+ chambres</option>
                </select>
              </div>

              {/* Sort */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">Trier par</label>
                <select
                  value={filters.sortBy}
                  onChange={(e) => updateFilter('sortBy', e.target.value)}
                  className="input"
                >
                  <option value="recents">Plus récents</option>
                  <option value="prix_asc">Prix croissant</option>
                  <option value="prix_desc">Prix décroissant</option>
                  <option value="surface">Surface</option>
                </select>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 mt-6">
            <button onClick={clearFilters} className="btn-secondary">
              Réinitialiser
            </button>
            <button className="btn-primary">
              {isSearching ? 'Recherche...' : `Voir ${searchResults.length} résultats`}
            </button>
          </div>
        </section>

        {/* Search Results */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-text font-display">
              {isSearching ? 'Recherche...' : `${searchResults.length} résultat${searchResults.length > 1 ? 's' : ''}`}
            </h2>
            
            {/* Quick Stats */}
            <div className="flex gap-4 text-sm text-text-muted">
              <span>Prix moyen: {searchResults.length > 0 ? formatPrice(Math.round(searchResults.reduce((sum, p) => sum + p.prix, 0) / searchResults.length)) : 'N/A'}</span>
              <span>Surface moyenne: {searchResults.length > 0 ? Math.round(searchResults.reduce((sum, p) => sum + p.surface, 0) / searchResults.length) : 0} m²</span>
            </div>
          </div>

          {/* Results Grid */}
          {searchResults.length === 0 && !isSearching ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="material-symbols-outlined text-primary text-3xl">search_off</span>
              </div>
              <h3 className="text-xl font-bold text-text mb-2">Aucun résultat</h3>
              <p className="text-text-muted mb-6">
                Aucun bien ne correspond à vos critères de recherche.
              </p>
              <div className="space-y-3">
                <button onClick={clearFilters} className="btn-primary">
                  Effacer les filtres
                </button>
                <div className="text-sm text-text-muted">
                  Suggestions :
                  <ul className="mt-2 space-y-1">
                    <li>• Élargir votre zone de recherche</li>
                    <li>• Augmenter votre budget</li>
                    <li>• Réduire les critères de surface</li>
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {searchResults.map((property) => (
                <div key={property.id} className="card card-hover group">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img 
                      src={property.photos[0]} 
                      alt={property.titre}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    
                    {/* Badges */}
                    <div className="absolute top-3 left-3">
                      <span className={`badge-primary ${
                        property.transaction === 'louer' ? 'bg-primary' : 'bg-slate-900'
                      }`}>
                        {property.transaction === 'louer' ? 'Louer' : 'Vendre'}
                      </span>
                    </div>
                    
                    <button className="absolute top-3 right-3 bg-surface/90 backdrop-blur-md p-1.5 rounded-full text-primary hover:text-danger transition-colors">
                      <span className="material-symbols-outlined text-xl">favorite</span>
                    </button>

                    {property.isNew && (
                      <div className="absolute bottom-3 left-3 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase">
                        Nouveau
                      </div>
                    )}
                  </div>

                  <div className="p-4">
                    <div className="flex items-center gap-1 text-primary/60 text-xs font-medium mb-1">
                      <span className="material-symbols-outlined text-sm">location_on</span>
                      <span>{property.ville}, {property.quartier}</span>
                    </div>
                    
                    <h3 className="font-bold text-text mb-2 line-clamp-1 group-hover:text-primary transition-colors">
                      {property.titre}
                    </h3>
                    
                    <div className="flex items-center gap-3 text-text-muted text-xs mb-4">
                      {property.chambres && (
                        <div className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">bed</span>
                          <span>{property.chambres} Ch.</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">square_foot</span>
                        <span>{property.surface} m²</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <span className="text-xl font-bold text-primary font-display">
                        {formatPrice(property.prix)}
                        {property.transaction === 'louer' && <span className="text-xs text-text-muted"> /mois</span>}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Save Search Alert */}
        {searchResults.length > 0 && (
          <section className="mt-12">
            <div className="bg-primary/5 border-2 border-primary/20 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary mb-2 font-display">
                    Créez une alerte de recherche
                  </h3>
                  <p className="text-text-muted">
                    Recevez les nouvelles annonces correspondant à vos critères par email.
                  </p>
                </div>
                <button className="btn-primary">
                  Créer une alerte
                </button>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
