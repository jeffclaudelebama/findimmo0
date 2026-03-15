'use client'

import Link from 'next/link'
import { useState } from 'react'
import { mockProperties } from '@/lib/data/mock-properties'
import { formatPrice } from '@/lib/utils'
import { Property, TransactionType, PropertyType } from '@/lib/types'

export default function RecherchePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'recents' | 'prix_asc' | 'prix_desc' | 'surface'>('recents')
  const [viewMode, setViewMode] = useState<'liste' | 'carte'>('liste')
  const [filters, setFilters] = useState({
    type: '' as PropertyType | '',
    prixMin: '',
    prixMax: '',
    chambresMin: '',
    surfaceMin: '',
    surfaceMax: '',
    localisation: ''
  })

  const filteredProperties = mockProperties.filter(property => {
    if (searchQuery && !property.titre.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !property.quartier.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false
    }
    if (filters.type && property.type !== filters.type) return false
    if (filters.prixMin && property.prix < parseInt(filters.prixMin)) return false
    if (filters.prixMax && property.prix > parseInt(filters.prixMax)) return false
    if (filters.chambresMin && (!property.chambres || property.chambres < parseInt(filters.chambresMin))) return false
    if (filters.localisation && !property.ville.toLowerCase().includes(filters.localisation.toLowerCase()) && 
        !property.quartier.toLowerCase().includes(filters.localisation.toLowerCase())) return false
    return true
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary text-white p-2 rounded-lg">
              <span className="material-symbols-outlined block">apartment</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-primary font-display">FIND Immo</h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-primary/10 rounded-full transition-colors">
              <span className="material-symbols-outlined text-primary">notifications</span>
            </button>
            <button className="flex items-center gap-2 p-1 pr-3 hover:bg-primary/10 rounded-full transition-colors border border-border">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden">
                <span className="material-symbols-outlined text-primary text-sm">person</span>
              </div>
              <span className="text-sm font-semibold hidden sm:inline">Mon Compte</span>
            </button>
          </div>
        </div>
      </header>

      {/* Search and Filter Bar */}
      <section className="bg-background px-4 py-6 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-4">
            {/* Search Input */}
            <div className="relative w-full max-w-2xl">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary/60">search</span>
              <input 
                className="w-full pl-12 pr-4 py-3.5 bg-surface border-none rounded-xl shadow-sm focus:ring-2 focus:ring-primary/20 text-text placeholder:text-text-muted"
                placeholder="Rechercher un quartier, une ville..." 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Filter Chips */}
            <div className="flex gap-3 overflow-x-auto no-scrollbar py-2">
              <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-surface border border-border px-5 shadow-sm hover:border-primary transition-all">
                <span className="text-sm font-medium">Type</span>
                <span className="material-symbols-outlined text-sm">expand_more</span>
              </button>
              <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-surface border border-border px-5 shadow-sm hover:border-primary transition-all">
                <span className="text-sm font-medium">Prix</span>
                <span className="material-symbols-outlined text-sm">expand_more</span>
              </button>
              <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-surface border border-border px-5 shadow-sm hover:border-primary transition-all">
                <span className="text-sm font-medium">Quartier</span>
                <span className="material-symbols-outlined text-sm">expand_more</span>
              </button>
              <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-surface border border-border px-5 shadow-sm hover:border-primary transition-all">
                <span className="text-sm font-medium">Surface</span>
                <span className="material-symbols-outlined text-sm">expand_more</span>
              </button>
              <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary text-white px-5 shadow-sm hover:bg-primary-hover transition-all">
                <span className="material-symbols-outlined text-sm">tune</span>
                <span className="text-sm font-medium">Filtres</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-text font-display">
              Propriétés disponibles <span className="text-primary font-medium text-lg ml-2">({filteredProperties.length})</span>
            </h2>
            <div className="flex items-center bg-surface p-1 rounded-full border border-border shadow-sm">
              <button 
                className={`px-4 py-1.5 rounded-full font-medium text-sm transition-colors ${
                  viewMode === 'liste' ? 'bg-primary text-white' : 'text-text-muted'
                }`}
                onClick={() => setViewMode('liste')}
              >
                Liste
              </button>
              <button 
                className={`px-4 py-1.5 rounded-full font-medium text-sm transition-colors ${
                  viewMode === 'carte' ? 'bg-primary text-white' : 'text-text-muted'
                }`}
                onClick={() => setViewMode('carte')}
              >
                Carte
              </button>
            </div>
          </div>

          {/* Sort Dropdown */}
          <div className="mb-6 flex justify-end">
            <div className="relative">
              <select 
                className="appearance-none bg-surface border border-border rounded-lg px-4 py-2 pr-10 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
              >
                <option value="recents">Plus récents</option>
                <option value="prix_asc">Prix croissant</option>
                <option value="prix_desc">Prix décroissant</option>
                <option value="surface">Surface (m²)</option>
              </select>
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-text-muted">expand_more</span>
            </div>
          </div>

          {/* Property Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProperties.map((property: Property) => (
              <div key={property.id} className="group card card-hover">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <div className="absolute top-3 left-3 z-10">
                    <span className={`badge-primary ${
                      property.transaction === 'louer' ? 'bg-primary' : 'bg-slate-900'
                    }`}>
                      {property.transaction === 'louer' ? 'Louer' : 'Vendre'}
                    </span>
                  </div>
                  <button className="absolute top-3 right-3 z-10 bg-surface/80 backdrop-blur-md p-1.5 rounded-full text-primary hover:text-danger transition-colors">
                    <span className="material-symbols-outlined text-xl">favorite</span>
                  </button>
                  <img 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    src={property.photos[0]} 
                    alt={property.titre}
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-1 text-primary/60 text-xs font-medium mb-1">
                    <span className="material-symbols-outlined text-xs">location_on</span>
                    <span>{property.quartier}, {property.ville}</span>
                  </div>
                  <h3 className="font-bold text-text mb-2 line-clamp-1 group-hover:text-primary transition-colors font-body">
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
                      {property.transaction === 'louer' && <span className="text-xs font-normal text-text-muted"> /mois</span>}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Floating Map Button Mobile */}
          <button className="fixed bottom-24 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-full shadow-2xl z-50 lg:hidden hover:scale-105 active:scale-95 transition-all">
            <span className="material-symbols-outlined">map</span>
            <span className="font-bold text-sm">Afficher la carte</span>
          </button>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="sticky bottom-0 z-50 bg-surface border-t border-border px-4 pb-6 pt-3 flex justify-around items-center">
        <Link href="/recherche" className="flex flex-col items-center gap-1 text-primary">
          <span className="material-symbols-outlined text-2xl fill">search</span>
          <span className="text-[10px] font-bold font-body">Explorer</span>
        </Link>
        <Link href="/favoris" className="flex flex-col items-center gap-1 text-text-muted hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-2xl">favorite</span>
          <span className="text-[10px] font-medium font-body">Favoris</span>
        </Link>
        <Link href="/messages" className="flex flex-col items-center gap-1 text-text-muted hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-2xl">chat_bubble</span>
          <span className="text-[10px] font-medium font-body">Messages</span>
        </Link>
        <Link href="/profil" className="flex flex-col items-center gap-1 text-text-muted hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-2xl">person</span>
          <span className="text-[10px] font-medium font-body">Profil</span>
        </Link>
      </nav>
    </div>
  )
}
