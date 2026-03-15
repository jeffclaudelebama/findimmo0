'use client'

import Link from 'next/link'
import { useState } from 'react'
import { mockProperties } from '@/lib/data/mock-properties'
import { formatPrice } from '@/lib/utils'
import { PropertyType, TransactionType, Property } from '@/lib/types'

export default function HomePage() {
  const [searchLocation, setSearchLocation] = useState('')
  const [transactionType, setTransactionType] = useState<TransactionType>('louer')
  const [maxBudget, setMaxBudget] = useState('')

  const featuredProperties = mockProperties.slice(0, 3)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md p-4 justify-between border-b border-border flex items-center">
        <div className="text-primary flex size-10 shrink-0 items-center justify-center">
          <span className="material-symbols-outlined text-3xl">menu</span>
        </div>
        <h1 className="text-primary text-xl font-extrabold tracking-tight flex-1 text-center font-display">FIND Immo</h1>
        <div className="flex w-10 items-center justify-end">
          <button className="flex items-center justify-center rounded-full size-10 bg-primary/10 text-primary">
            <span className="material-symbols-outlined">person</span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="p-4">
        <div 
          className="relative bg-cover bg-center flex flex-col justify-end overflow-hidden rounded-xl min-h-[400px] shadow-xl"
          style={{
            backgroundImage: `linear-gradient(0deg, rgba(27, 67, 50, 0.9) 0%, rgba(0, 0, 0, 0) 60%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAHrxcQib1uBxVokO9whn-j08dS8gXlSUu7HbH6jfsKSx0hW3HbWqMNPEwJRSN29vvRNLePyYrrrmswxqAU5V0GMfpkwkMyALInnEd5lF4coX4MGB1zLyqK4cZO1GJ3fYrgHncsJlH-P6ARUT8VK-pUqgS6Y8uxIJ7vbr-t8YRo7UKbGq_skO0hkLi7nKXzxvWtAzvVNVuQhRYO7ACyh_0a4FvOfMSgkff69sYK43AeUePWS_DYG1L8Cx5B_kMmWcRw_LTxhPK0iQ")`
          }}
        >
          <div className="p-6 space-y-4">
            <h2 className="text-white text-3xl font-extrabold leading-tight font-display">
              L'immobilier au Gabon, en toute confiance.
            </h2>
            
            {/* Search Bar */}
            <div className="bg-surface p-2 rounded-xl shadow-lg space-y-2">
              <div className="flex items-center bg-primary/5 rounded-lg px-3 py-2 border border-border">
                <span className="material-symbols-outlined text-primary/60 mr-2">location_on</span>
                <input 
                  className="bg-transparent border-none focus:ring-0 w-full text-sm font-medium font-body"
                  placeholder="Où souhaitez-vous habiter ?" 
                  type="text"
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center bg-primary/5 rounded-lg px-3 py-2 border border-border">
                  <span className="material-symbols-outlined text-primary/60 mr-2">home_work</span>
                  <select 
                    className="bg-transparent border-none focus:ring-0 w-full text-sm font-medium appearance-none font-body"
                    value={transactionType}
                    onChange={(e) => setTransactionType(e.target.value as TransactionType)}
                  >
                    <option value="louer">Louer</option>
                    <option value="vendre">Acheter</option>
                    <option value="terrain">Terrain</option>
                  </select>
                </div>
                <div className="flex items-center bg-primary/5 rounded-lg px-3 py-2 border border-border">
                  <span className="material-symbols-outlined text-primary/60 mr-2">payments</span>
                  <input 
                    className="bg-transparent border-none focus:ring-0 w-full text-sm font-medium font-body"
                    placeholder="Budget Max" 
                    type="text"
                    value={maxBudget}
                    onChange={(e) => setMaxBudget(e.target.value)}
                  />
                </div>
              </div>
              <button className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-primary-hover transition-colors">
                Rechercher
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="px-4 py-2">
        <div className="bg-primary/5 border border-border rounded-xl py-3 px-4 flex justify-between items-center overflow-x-auto whitespace-nowrap gap-4 no-scrollbar">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-sm">verified</span>
            <span className="text-[11px] font-bold text-primary uppercase tracking-wider">Commission réduite</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-sm">gpp_good</span>
            <span className="text-[11px] font-bold text-primary uppercase tracking-wider">Annonces vérifiées</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-sm">chat_bubble</span>
            <span className="text-[11px] font-bold text-primary uppercase tracking-wider">Contact direct</span>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="p-4 grid grid-cols-3 gap-3">
        <div className="flex flex-col items-center gap-2">
          <div className="w-full aspect-square bg-surface rounded-xl shadow-sm border border-border flex items-center justify-center hover:bg-primary hover:text-white transition-all group">
            <span className="material-symbols-outlined text-3xl text-primary group-hover:text-white">key</span>
          </div>
          <p className="text-xs font-bold text-text-muted font-body">Louer</p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="w-full aspect-square bg-surface rounded-xl shadow-sm border border-border flex items-center justify-center hover:bg-primary hover:text-white transition-all group">
            <span className="material-symbols-outlined text-3xl text-primary group-hover:text-white">real_estate_agent</span>
          </div>
          <p className="text-xs font-bold text-text-muted font-body">Acheter</p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="w-full aspect-square bg-surface rounded-xl shadow-sm border border-border flex items-center justify-center hover:bg-primary hover:text-white transition-all group">
            <span className="material-symbols-outlined text-3xl text-primary group-hover:text-white">landscape</span>
          </div>
          <p className="text-xs font-bold text-text-muted font-body">Terrain</p>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-6">
        <div className="flex justify-between items-center px-4 mb-4">
          <h3 className="text-lg font-extrabold text-text font-display">Annonces à la une</h3>
          <Link href="/recherche" className="text-primary text-sm font-bold">Voir tout</Link>
        </div>
        <div className="flex gap-4 overflow-x-auto px-4 no-scrollbar pb-4">
          {featuredProperties.map((property: Property) => (
            <div key={property.id} className="min-w-[280px] card card-hover">
              <div className="h-40 bg-cover bg-center relative" style={{ backgroundImage: `url(${property.photos[0]})` }}>
                <div className="absolute top-2 right-2 bg-surface/90 p-1.5 rounded-full shadow-sm">
                  <span className="material-symbols-outlined text-danger text-xl">favorite</span>
                </div>
                {property.isNew && (
                  <div className="absolute bottom-2 left-2 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase">
                    Nouveau
                  </div>
                )}
              </div>
              <div className="p-3">
                <p className="text-primary font-extrabold text-lg font-display">
                  {formatPrice(property.prix)}
                  {property.transaction === 'louer' && <span className="text-[10px] text-text-muted font-medium"> /mois</span>}
                </p>
                <p className="text-text font-bold text-sm truncate font-body">{property.titre}</p>
                <div className="flex items-center gap-1 mt-1 text-text-muted text-xs">
                  <span className="material-symbols-outlined text-sm">location_on</span>
                  <span>{property.ville}, {property.quartier}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Landlord CTA Section */}
      <section className="p-4 mb-20">
        <div className="bg-primary rounded-2xl p-6 relative overflow-hidden">
          <div className="relative z-10 space-y-3">
            <h3 className="text-white text-xl font-extrabold font-display">Vous avez un bien ?</h3>
            <p className="text-white/80 text-sm leading-relaxed font-body">
              Publiez gratuitement votre annonce et recevez des demandes vérifiées de locataires et acheteurs.
            </p>
            <Link href="/publier" className="inline-block bg-surface text-primary font-bold px-6 py-3 rounded-lg mt-2">
              Publiez gratuitement
            </Link>
          </div>
          <div className="absolute -right-4 -bottom-4 opacity-20">
            <span className="material-symbols-outlined text-[120px] text-white">add_business</span>
          </div>
        </div>
      </section>

      {/* Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex gap-2 border-t border-border bg-surface/95 backdrop-blur-md px-4 pb-4 pt-2 shadow-lg">
        <Link href="/" className="flex flex-1 flex-col items-center justify-center gap-1 text-primary">
          <span className="material-symbols-outlined text-2xl fill">home</span>
          <p className="text-[10px] font-bold uppercase tracking-widest font-body">Accueil</p>
        </Link>
        <Link href="/favoris" className="flex flex-1 flex-col items-center justify-center gap-1 text-text-muted">
          <span className="material-symbols-outlined text-2xl">favorite</span>
          <p className="text-[10px] font-bold uppercase tracking-widest font-body">Favoris</p>
        </Link>
        <Link href="/messages" className="flex flex-1 flex-col items-center justify-center gap-1 text-text-muted">
          <span className="material-symbols-outlined text-2xl">chat</span>
          <p className="text-[10px] font-bold uppercase tracking-widest font-body">Messages</p>
        </Link>
        <Link href="/profil" className="flex flex-1 flex-col items-center justify-center gap-1 text-text-muted">
          <span className="material-symbols-outlined text-2xl">person</span>
          <p className="text-[10px] font-bold uppercase tracking-widest font-body">Profil</p>
        </Link>
      </div>
    </div>
  )
}
