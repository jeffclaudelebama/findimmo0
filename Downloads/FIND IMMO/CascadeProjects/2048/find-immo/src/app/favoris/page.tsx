'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useCurrentUser, useVisitPass } from '@/hooks'
import { formatPrice } from '@/lib/utils'
import { mockProperties } from '@/lib/data'
import { Property } from '@/lib/types'

export default function FavorisPage() {
  const { user, isAuthenticated } = useCurrentUser()
  const { hasPass, needsPass } = useVisitPass()
  const [sortBy, setSortBy] = useState<'recent' | 'price_asc' | 'price_desc'>('recent')
  const [filterType, setFilterType] = useState<'all' | 'louer' | 'vendre'>('all')

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text mb-4">Connectez-vous pour voir vos favoris</h1>
          <Link href="/auth/login" className="btn-primary">
            Se connecter
          </Link>
        </div>
      </div>
    )
  }

  // Mock favorite properties
  const favoriteProperties: Property[] = mockProperties.slice(0, 3)

  // Sort and filter properties
  const filteredProperties = favoriteProperties
    .filter(property => filterType === 'all' || property.transaction === filterType)
    .sort((a, b) => {
      switch (sortBy) {
        case 'price_asc':
          return a.prix - b.prix
        case 'price_desc':
          return b.prix - a.prix
        case 'recent':
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      }
    })

  const removeFromFavorites = (propertyId: string) => {
    // Mock remove from favorites
    console.log('Removing from favorites:', propertyId)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">arrow_back</span>
              <h1 className="text-xl font-bold text-primary font-display">Mes favoris</h1>
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/messages" className="p-2 hover:bg-primary/10 rounded-full transition-colors relative">
              <span className="material-symbols-outlined text-primary">chat</span>
              <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full"></span>
            </Link>
            <Link href="/profil" className="flex items-center gap-2 p-1 pr-3 hover:bg-primary/10 rounded-full transition-colors border border-border">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden">
                <span className="material-symbols-outlined text-primary text-sm">person</span>
              </div>
              <span className="text-sm font-semibold hidden sm:inline">{user.prenom}</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Visit Pass Banner */}
        {needsPass && (
          <div className="bg-primary/10 border-2 border-primary/20 rounded-xl p-6 mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-primary mb-2 font-display">
                  Débloquez les visites illimitées
                </h3>
                <p className="text-text-muted mb-4">
                  Avec votre forfait visites, vous pouvez visiter tous vos favoris sans limitation.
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
        <section className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card p-6">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-3xl">favorite</span>
                <div>
                  <p className="text-2xl font-bold text-text font-display">{favoriteProperties.length}</p>
                  <p className="text-sm text-text-muted">Favoris</p>
                </div>
              </div>
            </div>
            <div className="card p-6">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-accent text-3xl">event</span>
                <div>
                  <p className="text-2xl font-bold text-text font-display">2</p>
                  <p className="text-sm text-text-muted">Visites planifiées</p>
                </div>
              </div>
            </div>
            <div className="card p-6">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-success text-3xl">trending_up</span>
                <div>
                  <p className="text-2xl font-bold text-text font-display">15%</p>
                  <p className="text-sm text-text-muted">Nouveaux biens</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <div className="flex gap-2">
              <button
                onClick={() => setFilterType('all')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filterType === 'all'
                    ? 'bg-primary text-white'
                    : 'bg-surface border border-border text-text-muted hover:bg-primary/5'
                }`}
              >
                Tous ({favoriteProperties.length})
              </button>
              <button
                onClick={() => setFilterType('louer')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filterType === 'louer'
                    ? 'bg-primary text-white'
                    : 'bg-surface border border-border text-text-muted hover:bg-primary/5'
                }`}
              >
                Location ({favoriteProperties.filter(p => p.transaction === 'louer').length})
              </button>
              <button
                onClick={() => setFilterType('vendre')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filterType === 'vendre'
                    ? 'bg-primary text-white'
                    : 'bg-surface border border-border text-text-muted hover:bg-primary/5'
                }`}
              >
                Vente ({favoriteProperties.filter(p => p.transaction === 'vendre').length})
              </button>
            </div>

            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="appearance-none bg-surface border border-border rounded-lg px-4 py-2 pr-10 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary"
              >
                <option value="recent">Plus récents</option>
                <option value="price_asc">Prix croissant</option>
                <option value="price_desc">Prix décroissant</option>
              </select>
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-text-muted">expand_more</span>
            </div>
          </div>
        </section>

        {/* Properties Grid */}
        <section>
          {filteredProperties.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="material-symbols-outlined text-primary text-3xl">favorite_border</span>
              </div>
              <h3 className="text-xl font-bold text-text mb-2">Aucun favori</h3>
              <p className="text-text-muted mb-6">
                {filterType === 'all' 
                  ? 'Commencez à ajouter des biens à vos favoris pour les retrouver facilement.'
                  : 'Aucun favori dans cette catégorie.'}
              </p>
              <Link href="/recherche" className="btn-primary">
                Explorer les annonces
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProperties.map((property) => (
                <div key={property.id} className="card card-hover group">
                  <div className="relative">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img 
                        src={property.photos[0]} 
                        alt={property.titre}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    
                    {/* Badges */}
                    <div className="absolute top-3 left-3">
                      <span className={`badge-primary ${
                        property.transaction === 'louer' ? 'bg-primary' : 'bg-slate-900'
                      }`}>
                        {property.transaction === 'louer' ? 'Louer' : 'Vendre'}
                      </span>
                    </div>
                    
                    {/* Remove from favorites button */}
                    <button
                      onClick={() => removeFromFavorites(property.id)}
                      className="absolute top-3 right-3 bg-surface/90 backdrop-blur-md p-2 rounded-full shadow-sm hover:bg-danger hover:text-white transition-colors"
                    >
                      <span className="material-symbols-outlined text-xl">favorite</span>
                    </button>

                    {/* New badge */}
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
                      <div>
                        <span className="text-xl font-bold text-primary font-display">
                          {formatPrice(property.prix)}
                        </span>
                        {property.transaction === 'louer' && (
                          <span className="text-xs text-text-muted font-medium"> /mois</span>
                        )}
                      </div>
                      
                      <div className="flex gap-2">
                        <Link href={`/bien/${property.id}`} className="btn-primary text-sm">
                          Voir
                        </Link>
                        {hasPass && (
                          <button className="btn-accent text-sm">
                            Visiter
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

      {/* Bottom Navigation Mobile */}
      <nav className="fixed bottom-0 left-0 right-0 md:hidden bg-surface/95 backdrop-blur-md border-t border-border px-4 py-2 z-50">
        <div className="flex justify-around items-center h-16">
          <Link href="/recherche" className="flex flex-col items-center text-text-muted">
            <span className="material-symbols-outlined">search</span>
            <span className="text-[10px] font-bold font-body">Recherche</span>
          </Link>
          <Link href="/favoris" className="flex flex-col items-center text-primary">
            <span className="material-symbols-outlined fill">favorite</span>
            <span className="text-[10px] font-bold font-body">Favoris</span>
          </Link>
          <Link href="/messages" className="flex flex-col items-center text-text-muted relative">
            <span className="material-symbols-outlined">forum</span>
            <span className="text-[10px] font-bold font-body">Messages</span>
            <span className="absolute top-0 right-2 w-2 h-2 bg-danger rounded-full"></span>
          </Link>
          <Link href="/dashboard/locataire" className="flex flex-col items-center text-text-muted">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="text-[10px] font-bold font-body">Dashboard</span>
          </Link>
        </div>
      </nav>
    </div>
  )
}
