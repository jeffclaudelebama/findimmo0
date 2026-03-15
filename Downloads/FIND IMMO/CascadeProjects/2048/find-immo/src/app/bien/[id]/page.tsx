'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useParams } from 'next/navigation'
import { mockProperties } from '@/lib/data/mock-properties'
import { formatPrice, calculateFees } from '@/lib/utils'
import { Property } from '@/lib/types'

export default function PropertyDetailPage() {
  const params = useParams()
  const propertyId = params.id as string
  
  const property = mockProperties.find(p => p.id === propertyId)
  
  if (!property) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text mb-4">Bien non trouvé</h1>
          <Link href="/recherche" className="btn-primary">
            Retour à la recherche
          </Link>
        </div>
      </div>
    )
  }

  const fees = calculateFees(property.prix)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  return (
    <div className="min-h-screen bg-background">
      {/* Header Navigation */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border px-4 py-3">
        <div className="max-w-screen-xl mx-auto flex items-center justify-between">
          <Link href="/recherche" className="p-2 hover:bg-primary/10 rounded-full transition-colors">
            <span className="material-symbols-outlined text-primary">arrow_back</span>
          </Link>
          <h1 className="text-lg font-bold text-primary font-display">Détails de l'annonce</h1>
          <div className="flex gap-2">
            <button className="p-2 hover:bg-primary/10 rounded-full transition-colors">
              <span className="material-symbols-outlined text-primary">share</span>
            </button>
            <button className="p-2 hover:bg-primary/10 rounded-full transition-colors">
              <span className="material-symbols-outlined text-primary">favorite</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-screen-xl mx-auto pb-24">
        {/* Photo Gallery Section */}
        <section className="p-4">
          <div className="grid grid-cols-4 grid-rows-2 gap-2 h-[400px] md:h-[600px] rounded-xl overflow-hidden">
            <div className="col-span-4 md:col-span-3 row-span-2 relative group">
              <div 
                className="w-full h-full bg-center bg-cover transition-transform duration-500 group-hover:scale-105" 
                style={{ backgroundImage: `url(${property.photos[currentImageIndex]})` }}
              />
              <button className="absolute bottom-4 right-4 bg-surface/90 text-primary px-4 py-2 rounded-full font-bold flex items-center gap-2 text-sm shadow-lg">
                <span className="material-symbols-outlined text-sm">photo_library</span>
                Voir toutes les photos
              </button>
            </div>
            {property.photos.slice(1, 3).map((photo, index) => (
              <div 
                key={index}
                className="hidden md:block col-span-1 row-span-1 bg-center bg-cover cursor-pointer"
                style={{ backgroundImage: `url(${photo})` }}
                onClick={() => setCurrentImageIndex(index + 1)}
              />
            ))}
          </div>
        </section>

        {/* Main Info */}
        <section className="px-4 py-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-wider mb-2">
                Exclusivité FIND Immo
              </span>
              <h2 className="text-3xl font-bold tracking-tight font-display">{property.titre}</h2>
              <p className="text-text-muted flex items-center gap-1 mt-1">
                <span className="material-symbols-outlined text-sm">location_on</span>
                {property.quartier}, {property.ville}
              </p>
            </div>
            <div className="text-left md:text-right">
              <p className="text-3xl font-extrabold text-primary font-display">
                {formatPrice(property.prix)}
              </p>
              <p className="text-sm text-text-muted">
                Honoraires inclus à la charge de l'acquéreur
              </p>
            </div>
          </div>

          {/* Specs Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-surface p-4 rounded-xl border border-border flex items-center gap-4">
              <span className="material-symbols-outlined text-primary text-3xl">apartment</span>
              <div>
                <p className="text-xs text-text-muted uppercase font-bold">Type</p>
                <p className="font-bold capitalize">{property.type}</p>
              </div>
            </div>
            <div className="bg-surface p-4 rounded-xl border border-border flex items-center gap-4">
              <span className="material-symbols-outlined text-primary text-3xl">straighten</span>
              <div>
                <p className="text-xs text-text-muted uppercase font-bold">Surface</p>
                <p className="font-bold">{property.surface} m²</p>
              </div>
            </div>
            <div className="bg-surface p-4 rounded-xl border border-border flex items-center gap-4">
              <span className="material-symbols-outlined text-primary text-3xl">bed</span>
              <div>
                <p className="text-xs text-text-muted uppercase font-bold">Pièces</p>
                <p className="font-bold">{property.chambres ? `${property.chambres} Pièces` : '-'}</p>
              </div>
            </div>
            <div className="bg-surface p-4 rounded-xl border border-border flex items-center gap-4">
              <span className="material-symbols-outlined text-primary text-3xl">chair</span>
              <div>
                <p className="text-xs text-text-muted uppercase font-bold">État</p>
                <p className="font-bold capitalize">{property.etat || '-'}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Savings Section */}
        <section className="px-4 py-8">
          <div className="bg-primary text-surface rounded-xl p-6 md:p-10 shadow-xl overflow-hidden relative">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-6 font-display">Économisez avec FIND Immo</h3>
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-surface/20">
                    <span>Agence traditionnelle (5%)</span>
                    <span className="line-through opacity-60">{formatPrice(fees.agenceTrad)}</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-surface/20 font-bold text-xl">
                    <span>Commission FIND Immo</span>
                    <span className="text-accent">{formatPrice(fees.findImmo)}</span>
                  </div>
                  <div className="bg-surface/10 p-4 rounded-lg flex items-center gap-4">
                    <span className="material-symbols-outlined text-accent text-3xl">savings</span>
                    <div>
                      <p className="text-sm uppercase font-bold opacity-80">Gain de pouvoir d'achat</p>
                      <p className="text-2xl font-extrabold font-display">+ {formatPrice(fees.economie)} d'économie</p>
                    </div>
                  </div>
                </div>
                <div className="hidden md:block text-center p-6 border-2 border-dashed border-surface/30 rounded-xl">
                  <p className="text-lg italic opacity-90">
                    "Pourquoi payer plus pour le même service ? Notre modèle direct réduit les frais sans compromis sur la qualité."
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-surface/5 rounded-full -mr-32 -mt-32"></div>
          </div>
        </section>

        {/* Owner Contact Section */}
        <section className="px-4 py-8 grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4 font-display">Description du bien</h3>
            <p className="text-text-muted leading-relaxed mb-4 font-body">
              {property.description}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 list-none p-0">
              {property.equipements.map((equipement, index) => (
                <li key={index} className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-accent">check_circle</span>
                  {equipement}
                </li>
              ))}
            </div>
          </div>
          <div className="bg-surface p-6 rounded-xl border-2 border-primary/20 shadow-sm sticky top-24 h-fit">
            <h4 className="font-bold text-lg mb-4 text-center">Contacter le propriétaire</h4>
            <div className="text-center mb-6">
              <p className="text-xs text-text-muted uppercase font-bold mb-1">Téléphone direct</p>
              <a className="text-2xl font-black text-primary hover:underline" href={`tel:${property.bailleurTelephone}`}>
                {property.bailleurTelephone}
              </a>
            </div>
            <div className="flex flex-col gap-3">
              <a 
                href={`https://wa.me/${property.bailleurTelephone.replace(/[^\d]/g, '')}`}
                className="w-full bg-whatsapp text-surface py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity shadow-lg"
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.633 1.433h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"></path>
                </svg>
                WhatsApp Direct
              </a>
              <button className="w-full bg-primary text-surface py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-primary-hover transition-colors">
                <span className="material-symbols-outlined">event</span>
                Planifier une visite
              </button>
              <p className="text-[10px] text-center text-text-muted mt-2 px-4 italic">
                En contactant le propriétaire, vous acceptez nos conditions d'utilisation.
              </p>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="px-4 py-8">
          <h3 className="text-2xl font-bold mb-4 font-display">Localisation</h3>
          <div className="w-full h-64 rounded-xl overflow-hidden bg-primary/5 flex items-center justify-center border border-border">
            <div className="text-center">
              <span className="material-symbols-outlined text-primary text-5xl mb-2">map</span>
              <p className="font-bold text-primary">{property.ville}, {property.quartier}</p>
              <p className="text-sm text-text-muted">Localisation précise partagée après contact</p>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Navigation (Mobile) */}
      <nav className="fixed bottom-0 left-0 right-0 md:hidden bg-surface/95 backdrop-blur-md border-t border-border px-4 py-2 z-50">
        <div className="flex justify-around items-center h-16">
          <Link href="/recherche" className="flex flex-col items-center text-primary">
            <span className="material-symbols-outlined">search</span>
            <span className="text-[10px] font-bold font-body">Recherche</span>
          </Link>
          <Link href="/favoris" className="flex flex-col items-center text-text-muted">
            <span className="material-symbols-outlined">favorite</span>
            <span className="text-[10px] font-bold font-body">Favoris</span>
          </Link>
          <Link href="/messages" className="flex flex-col items-center text-text-muted">
            <span className="material-symbols-outlined">forum</span>
            <span className="text-[10px] font-bold font-body">Messages</span>
          </Link>
          <Link href="/profil" className="flex flex-col items-center text-text-muted">
            <span className="material-symbols-outlined">person</span>
            <span className="text-[10px] font-bold font-body">Profil</span>
          </Link>
        </div>
      </nav>
    </div>
  )
}
