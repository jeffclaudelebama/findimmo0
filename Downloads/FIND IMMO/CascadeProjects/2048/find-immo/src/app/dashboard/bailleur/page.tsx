'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useCurrentUser } from '@/hooks'
import { formatPrice, formatDate } from '@/lib/utils'
import { mockProperties } from '@/lib/data/mock-properties'

export default function BailleurDashboard() {
  const { user, isAuthenticated, isBailleur } = useCurrentUser()
  const [selectedTab, setSelectedTab] = useState<'annonces' | 'visites' | 'messages'>('annonces')

  if (!isAuthenticated || !user || (!isBailleur && user.role !== 'ADMIN')) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text mb-4">Accès réservé aux bailleurs</h1>
          <Link href="/auth/login" className="btn-primary">
            Se connecter
          </Link>
        </div>
      </div>
    )
  }

  // Mock data pour le dashboard bailleur
  const myProperties = mockProperties.slice(0, 3)
  const pendingVisits = [
    { id: '1', property: myProperties[0], date: '2024-01-20', time: '14:00', locataire: 'Marie Ondo' },
    { id: '2', property: myProperties[1], date: '2024-01-21', time: '10:00', locataire: 'Jean Mba' }
  ]
  const messages = [
    { id: '1', property: myProperties[0], sender: 'Marie Ondo', message: 'Bonjour, je suis intéressé...', date: '2024-01-19', unread: true },
    { id: '2', property: myProperties[1], sender: 'Jean Mba', message: 'Est-ce que le bien est...', date: '2024-01-18', unread: false }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-xl">domain</span>
              </div>
              <h1 className="text-xl font-bold text-primary font-display">FIND Immo</h1>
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
        {/* Welcome Section */}
        <section className="mb-8">
          <h2 className="text-3xl font-bold text-text mb-2 font-display">
            Tableau de bord, {user.prenom} 👋
          </h2>
          <p className="text-text-muted">
            Gérez vos annonces et suivez les demandes de visite.
          </p>
        </section>

        {/* Quick Actions */}
        <section className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/publier" className="card p-6 hover:bg-primary/5 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <span className="material-symbols-outlined text-primary text-2xl">add</span>
                </div>
                <div>
                  <h3 className="font-bold text-text">Publier une annonce</h3>
                  <p className="text-sm text-text-muted">Ajoutez un nouveau bien</p>
                </div>
              </div>
            </Link>
            
            <Link href="/visites" className="card p-6 hover:bg-primary/5 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <span className="material-symbols-outlined text-accent text-2xl">event</span>
                </div>
                <div>
                  <h3 className="font-bold text-text">Demandes de visite</h3>
                  <p className="text-sm text-text-muted">{pendingVisits.length} en attente</p>
                </div>
              </div>
            </Link>
            
            <Link href="/messages" className="card p-6 hover:bg-primary/5 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-whatsapp/10 rounded-lg flex items-center justify-center group-hover:bg-whatsapp/20 transition-colors">
                  <span className="material-symbols-outlined text-whatsapp text-2xl">chat</span>
                </div>
                <div>
                  <h3 className="font-bold text-text">Messages</h3>
                  <p className="text-sm text-text-muted">{messages.filter(m => m.unread).length} non lus</p>
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* Stats */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card p-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-3xl">home</span>
              <div>
                <p className="text-2xl font-bold text-text font-display">{myProperties.length}</p>
                <p className="text-sm text-text-muted">Annonces</p>
              </div>
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-accent text-3xl">event</span>
              <div>
                <p className="text-2xl font-bold text-text font-display">{pendingVisits.length}</p>
                <p className="text-sm text-text-muted">Visites</p>
              </div>
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-success text-3xl">visibility</span>
              <div>
                <p className="text-2xl font-bold text-text font-display">1,234</p>
                <p className="text-sm text-text-muted">Vues totales</p>
              </div>
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-whatsapp text-3xl">chat</span>
              <div>
                <p className="text-2xl font-bold text-text font-display">{messages.length}</p>
                <p className="text-sm text-text-muted">Messages</p>
              </div>
            </div>
          </div>
        </section>

        {/* Tabs Navigation */}
        <section className="mb-6">
          <div className="flex gap-4 border-b border-border">
            <button
              onClick={() => setSelectedTab('annonces')}
              className={`pb-3 px-1 font-medium transition-colors ${
                selectedTab === 'annonces'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-text-muted hover:text-text'
              }`}
            >
              Mes annonces ({myProperties.length})
            </button>
            <button
              onClick={() => setSelectedTab('visites')}
              className={`pb-3 px-1 font-medium transition-colors ${
                selectedTab === 'visites'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-text-muted hover:text-text'
              }`}
            >
              Visites ({pendingVisits.length})
            </button>
            <button
              onClick={() => setSelectedTab('messages')}
              className={`pb-3 px-1 font-medium transition-colors ${
                selectedTab === 'messages'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-text-muted hover:text-text'
              }`}
            >
              Messages ({messages.filter(m => m.unread).length})
            </button>
          </div>
        </section>

        {/* Tab Content */}
        <section>
          {selectedTab === 'annonces' && (
            <div className="space-y-4">
              {myProperties.map((property) => (
                <div key={property.id} className="card p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-4">
                      <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                        <img 
                          src={property.photos[0]} 
                          alt={property.titre}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-text mb-1">{property.titre}</h4>
                        <p className="text-sm text-text-muted mb-2">
                          {property.quartier}, {property.ville}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-text-muted mb-2">
                          <span>{property.surface} m²</span>
                          {property.chambres && <span>{property.chambres} Ch.</span>}
                          <span>{property.vues} vues</span>
                        </div>
                        <p className="text-lg font-bold text-primary font-display">
                          {formatPrice(property.prix)}
                          {property.transaction === 'louer' && <span className="text-sm text-text-muted"> /mois</span>}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Link href={`/modifier/${property.id}`} className="btn-secondary">
                        Modifier
                      </Link>
                      <Link href={`/bien/${property.id}`} className="btn-primary">
                        Voir
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {selectedTab === 'visites' && (
            <div className="space-y-4">
              {pendingVisits.map((visit) => (
                <div key={visit.id} className="card p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-4">
                      <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                        <img 
                          src={visit.property.photos[0]} 
                          alt={visit.property.titre}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-text mb-1">{visit.property.titre}</h4>
                        <p className="text-sm text-text-muted mb-2">
                          {visit.locataire} • {formatDate(visit.date)} à {visit.time}
                        </p>
                        <div className="flex gap-2">
                          <button className="btn-success text-sm">
                            Accepter
                          </button>
                          <button className="btn-secondary text-sm">
                            Refuser
                          </button>
                          <button className="btn-secondary text-sm">
                            Reporter
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {selectedTab === 'messages' && (
            <div className="space-y-4">
              {messages.map((message) => (
                <div key={message.id} className="card p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <span className="material-symbols-outlined text-primary">person</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-bold text-text">{message.sender}</h4>
                          {message.unread && (
                            <span className="w-2 h-2 bg-primary rounded-full"></span>
                          )}
                        </div>
                        <p className="text-sm text-text-muted mb-2">
                          {message.property.titre} • {formatDate(message.date)}
                        </p>
                        <p className="text-text line-clamp-2">{message.message}</p>
                      </div>
                    </div>
                    <Link href={`/messages/${message.id}`} className="btn-primary">
                      Répondre
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
