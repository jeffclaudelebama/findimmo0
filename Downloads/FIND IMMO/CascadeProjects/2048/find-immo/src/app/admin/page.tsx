'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useCurrentUser } from '@/hooks'
import { formatPrice, formatDate } from '@/lib/utils'
import { mockUsers, mockProperties, mockPayments } from '@/lib/data'
import { User, Property, Payment } from '@/lib/types'

export default function AdminDashboard() {
  const { user, isAuthenticated, isAdmin } = useCurrentUser()
  const [selectedTab, setSelectedTab] = useState<'overview' | 'users' | 'properties' | 'payments'>('overview')

  if (!isAuthenticated || !user || !isAdmin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text mb-4">Accès administrateur requis</h1>
          <Link href="/auth/login" className="btn-primary">
            Se connecter
          </Link>
        </div>
      </div>
    )
  }

  // Mock data pour le dashboard admin
  const stats = {
    totalUsers: mockUsers.length,
    totalProperties: mockProperties.length,
    totalPayments: mockPayments.length,
    totalRevenue: mockPayments.reduce((sum: number, p: Payment) => sum + p.montantFCFA, 0),
    pendingVisits: 12,
    newUsers: 3
  }

  const recentUsers = mockUsers.slice(0, 5)
  const recentProperties = mockProperties.slice(0, 5)
  const recentPayments = mockPayments.slice(0, 5)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-danger rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-xl">admin_panel_settings</span>
              </div>
              <h1 className="text-xl font-bold text-danger font-display">Admin FIND Immo</h1>
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/profil" className="flex items-center gap-2 p-1 pr-3 hover:bg-danger/10 rounded-full transition-colors border border-border">
              <div className="w-8 h-8 rounded-full bg-danger/20 flex items-center justify-center overflow-hidden">
                <span className="material-symbols-outlined text-danger text-sm">admin_panel_settings</span>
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
            Administration FIND Immo
          </h2>
          <p className="text-text-muted">
            Gérez la plateforme et supervisez toutes les activités.
          </p>
        </section>

        {/* Stats Overview */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card p-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-3xl">people</span>
              <div>
                <p className="text-2xl font-bold text-text font-display">{stats.totalUsers}</p>
                <p className="text-sm text-text-muted">Utilisateurs</p>
                <p className="text-xs text-success">+{stats.newUsers} cette semaine</p>
              </div>
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-accent text-3xl">home</span>
              <div>
                <p className="text-2xl font-bold text-text font-display">{stats.totalProperties}</p>
                <p className="text-sm text-text-muted">Annonces</p>
                <p className="text-xs text-success">Actives</p>
              </div>
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-success text-3xl">payments</span>
              <div>
                <p className="text-2xl font-bold text-text font-display">{stats.totalPayments}</p>
                <p className="text-sm text-text-muted">Paiements</p>
                <p className="text-xs text-success">Validés</p>
              </div>
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-danger text-3xl">trending_up</span>
              <div>
                <p className="text-2xl font-bold text-text font-display">{formatPrice(stats.totalRevenue)}</p>
                <p className="text-sm text-text-muted">Revenus totaux</p>
                <p className="text-xs text-success">Ce mois</p>
              </div>
            </div>
          </div>
        </section>

        {/* Tabs Navigation */}
        <section className="mb-6">
          <div className="flex gap-4 border-b border-border">
            <button
              onClick={() => setSelectedTab('overview')}
              className={`pb-3 px-1 font-medium transition-colors ${
                selectedTab === 'overview'
                  ? 'text-danger border-b-2 border-danger'
                  : 'text-text-muted hover:text-text'
              }`}
            >
              Vue d'ensemble
            </button>
            <button
              onClick={() => setSelectedTab('users')}
              className={`pb-3 px-1 font-medium transition-colors ${
                selectedTab === 'users'
                  ? 'text-danger border-b-2 border-danger'
                  : 'text-text-muted hover:text-text'
              }`}
            >
              Utilisateurs ({mockUsers.length})
            </button>
            <button
              onClick={() => setSelectedTab('properties')}
              className={`pb-3 px-1 font-medium transition-colors ${
                selectedTab === 'properties'
                  ? 'text-danger border-b-2 border-danger'
                  : 'text-text-muted hover:text-text'
              }`}
            >
              Annonces ({mockProperties.length})
            </button>
            <button
              onClick={() => setSelectedTab('payments')}
              className={`pb-3 px-1 font-medium transition-colors ${
                selectedTab === 'payments'
                  ? 'text-danger border-b-2 border-danger'
                  : 'text-text-muted hover:text-text'
              }`}
            >
              Paiements ({mockPayments.length})
            </button>
          </div>
        </section>

        {/* Tab Content */}
        <section>
          {selectedTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Users */}
              <div className="card p-6">
                <h3 className="text-lg font-bold text-text mb-4 font-display">Utilisateurs récents</h3>
                <div className="space-y-3">
                  {recentUsers.map((user: User) => (
                    <div key={user.id} className="flex items-center justify-between p-3 bg-background rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                          <span className="material-symbols-outlined text-primary text-sm">person</span>
                        </div>
                        <div>
                          <p className="font-medium text-text">{user.prenom} {user.nom}</p>
                          <p className="text-sm text-text-muted">{user.email}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`badge-primary ${
                          user.role === 'ADMIN' ? 'bg-danger' : 'bg-primary'
                        }`}>
                          {user.role}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Properties */}
              <div className="card p-6">
                <h3 className="text-lg font-bold text-text mb-4 font-display">Annonces récentes</h3>
                <div className="space-y-3">
                  {recentProperties.map((property: Property) => (
                    <div key={property.id} className="flex items-center justify-between p-3 bg-background rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <span className="material-symbols-outlined text-primary text-sm">home</span>
                        </div>
                        <div>
                          <p className="font-medium text-text line-clamp-1">{property.titre}</p>
                          <p className="text-sm text-text-muted">{property.ville}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-primary font-display">{formatPrice(property.prix)}</p>
                        <span className={`badge-primary ${
                          property.statut === 'active' ? 'bg-success' : 'bg-warning'
                        }`}>
                          {property.statut}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {selectedTab === 'users' && (
            <div className="card">
              <div className="p-6 border-b border-border">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-text font-display">Gestion des utilisateurs</h3>
                  <button className="btn-primary">
                    Ajouter un utilisateur
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left p-4 font-medium text-text-muted">Utilisateur</th>
                      <th className="text-left p-4 font-medium text-text-muted">Email</th>
                      <th className="text-left p-4 font-medium text-text-muted">Rôle</th>
                      <th className="text-left p-4 font-medium text-text-muted">Statut</th>
                      <th className="text-left p-4 font-medium text-text-muted">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockUsers.map((user: User) => (
                      <tr key={user.id} className="border-b border-border hover:bg-background">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                              <span className="material-symbols-outlined text-primary text-sm">person</span>
                            </div>
                            <span className="font-medium">{user.prenom} {user.nom}</span>
                          </div>
                        </td>
                        <td className="p-4 text-text-muted">{user.email}</td>
                        <td className="p-4">
                          <span className={`badge-primary ${
                            user.role === 'ADMIN' ? 'bg-danger' : 'bg-primary'
                          }`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className={`badge-primary ${
                            user.isActive ? 'bg-success' : 'bg-danger'
                          }`}>
                            {user.isActive ? 'Actif' : 'Inactif'}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <button className="text-primary hover:bg-primary/10 p-1 rounded transition-colors">
                              <span className="material-symbols-outlined">edit</span>
                            </button>
                            <button className="text-danger hover:bg-danger/10 p-1 rounded transition-colors">
                              <span className="material-symbols-outlined">delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {selectedTab === 'properties' && (
            <div className="card">
              <div className="p-6 border-b border-border">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-text font-display">Gestion des annonces</h3>
                  <button className="btn-primary">
                    Ajouter une annonce
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left p-4 font-medium text-text-muted">Annonce</th>
                      <th className="text-left p-4 font-medium text-text-muted">Propriétaire</th>
                      <th className="text-left p-4 font-medium text-text-muted">Prix</th>
                      <th className="text-left p-4 font-medium text-text-muted">Statut</th>
                      <th className="text-left p-4 font-medium text-text-muted">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockProperties.map((property: Property) => (
                      <tr key={property.id} className="border-b border-border hover:bg-background">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                              <span className="material-symbols-outlined text-primary text-sm">home</span>
                            </div>
                            <div>
                              <p className="font-medium line-clamp-1">{property.titre}</p>
                              <p className="text-sm text-text-muted">{property.ville}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 text-text-muted">{property.bailleurNom}</td>
                        <td className="p-4 font-bold text-primary font-display">{formatPrice(property.prix)}</td>
                        <td className="p-4">
                          <span className={`badge-primary ${
                            property.statut === 'active' ? 'bg-success' : 
                            property.statut === 'en_attente' ? 'bg-warning' : 'bg-danger'
                          }`}>
                            {property.statut}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <button className="text-primary hover:bg-primary/10 p-1 rounded transition-colors">
                              <span className="material-symbols-outlined">edit</span>
                            </button>
                            <button className="text-danger hover:bg-danger/10 p-1 rounded transition-colors">
                              <span className="material-symbols-outlined">delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {selectedTab === 'payments' && (
            <div className="card">
              <div className="p-6 border-b border-border">
                <h3 className="text-lg font-bold text-text font-display">Historique des paiements</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left p-4 font-medium text-text-muted">Référence</th>
                      <th className="text-left p-4 font-medium text-text-muted">Utilisateur</th>
                      <th className="text-left p-4 font-medium text-text-muted">Type</th>
                      <th className="text-left p-4 font-medium text-text-muted">Montant</th>
                      <th className="text-left p-4 font-medium text-text-muted">Statut</th>
                      <th className="text-left p-4 font-medium text-text-muted">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockPayments.map((payment: Payment) => (
                      <tr key={payment.id} className="border-b border-border hover:bg-background">
                        <td className="p-4 font-mono text-sm">{payment.reference}</td>
                        <td className="p-4 text-text-muted">
                          {mockUsers.find((u: User) => u.id === payment.userId)?.nom || 'N/A'}
                        </td>
                        <td className="p-4">
                          <span className="badge-primary bg-accent">
                            {payment.type === 'forfait_visite' ? 'Forfait Visite' : 
                             payment.type === 'frais_agence' ? 'Frais Agence' : 'Premium'}
                          </span>
                        </td>
                        <td className="p-4 font-bold text-primary font-display">{formatPrice(payment.montantFCFA)}</td>
                        <td className="p-4">
                          <span className={`badge-primary ${
                            payment.statut === 'confirmed' ? 'bg-success' : 
                            payment.statut === 'pending' ? 'bg-warning' : 'bg-danger'
                          }`}>
                            {payment.statut}
                          </span>
                        </td>
                        <td className="p-4 text-text-muted">{formatDate(payment.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
