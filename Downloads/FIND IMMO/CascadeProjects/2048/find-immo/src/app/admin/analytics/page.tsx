'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useCurrentUser } from '@/hooks'
import { formatPrice, formatDate } from '@/lib/utils'
import { mockUsers, mockProperties, mockPayments } from '@/lib/data'

// Mock analytics data
const getAnalyticsData = () => {
  const currentMonth = new Date().getMonth()
  const currentYear = new Date().getFullYear()
  
  // Monthly stats for the last 6 months
  const monthlyStats = Array.from({ length: 6 }, (_, i) => {
    const date = new Date(currentYear, currentMonth - i, 1)
    return {
      month: date.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }),
      users: Math.floor(Math.random() * 50) + 10,
      properties: Math.floor(Math.random() * 20) + 5,
      visits: Math.floor(Math.random() * 100) + 20,
      revenue: Math.floor(Math.random() * 5000000) + 1000000
    }
  }).reverse()

  // Property type distribution
  const propertyTypeStats = mockProperties.reduce((acc, property) => {
    acc[property.type] = (acc[property.type] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  // City distribution
  const cityStats = mockProperties.reduce((acc, property) => {
    acc[property.ville] = (acc[property.ville] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  // Transaction type distribution
  const transactionStats = mockProperties.reduce((acc, property) => {
    acc[property.transaction] = (acc[property.transaction] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  // Recent activity
  const recentActivity = [
    { type: 'user', message: 'Nouvel utilisateur inscrit', time: 'Il y a 5 minutes', icon: 'person_add' },
    { type: 'property', message: 'Nouvelle annonce publiée', time: 'Il y a 15 minutes', icon: 'home_add' },
    { type: 'payment', message: 'Paiement reçu', time: 'Il y a 1 heure', icon: 'payments' },
    { type: 'visit', message: 'Demande de visite', time: 'Il y a 2 heures', icon: 'event' },
  ]

  return {
    monthlyStats,
    propertyTypeStats,
    cityStats,
    transactionStats,
    recentActivity
  }
}

export default function AnalyticsPage() {
  const { user, isAuthenticated, isAdmin } = useCurrentUser()
  const [selectedPeriod, setSelectedPeriod] = useState<'7d' | '30d' | '90d' | '1y'>('30d')
  const analyticsData = getAnalyticsData()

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

  const totalRevenue = mockPayments.reduce((sum, p) => sum + p.montantFCFA, 0)
  const avgPropertyPrice = Math.round(mockProperties.reduce((sum, p) => sum + p.prix, 0) / mockProperties.length)
  const conversionRate = 3.5 // Mock conversion rate
  const avgTimeToRent = 45 // Mock days

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/admin" className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">arrow_back</span>
              <h1 className="text-xl font-bold text-primary font-display">Analytics</h1>
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value as any)}
              className="input text-sm"
            >
              <option value="7d">7 derniers jours</option>
              <option value="30d">30 derniers jours</option>
              <option value="90d">90 derniers jours</option>
              <option value="1y">1 an</option>
            </select>
            <button className="btn-secondary">
              Exporter
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* KPI Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="material-symbols-outlined text-primary text-3xl">trending_up</span>
              <span className="text-xs text-success font-medium">+12.5%</span>
            </div>
            <p className="text-2xl font-bold text-text font-display">{formatPrice(totalRevenue)}</p>
            <p className="text-sm text-text-muted">Revenus totaux</p>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="material-symbols-outlined text-accent text-3xl">home</span>
              <span className="text-xs text-success font-medium">+8.2%</span>
            </div>
            <p className="text-2xl font-bold text-text font-display">{mockProperties.length}</p>
            <p className="text-sm text-text-muted">Annonces actives</p>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="material-symbols-outlined text-success text-3xl">people</span>
              <span className="text-xs text-success font-medium">+15.3%</span>
            </div>
            <p className="text-2xl font-bold text-text font-display">{mockUsers.length}</p>
            <p className="text-sm text-text-muted">Utilisateurs</p>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="material-symbols-outlined text-warning text-3xl">percent</span>
              <span className="text-xs text-danger font-medium">-2.1%</span>
            </div>
            <p className="text-2xl font-bold text-text font-display">{conversionRate}%</p>
            <p className="text-sm text-text-muted">Taux de conversion</p>
          </div>
        </section>

        {/* Charts Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Revenue Chart */}
          <div className="card p-6">
            <h3 className="text-lg font-bold text-text mb-4 font-display">Évolution des revenus</h3>
            <div className="h-64 flex items-end justify-between gap-2">
              {analyticsData.monthlyStats.map((stat, index) => (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-primary rounded-t" style={{ height: `${(stat.revenue / 6000000) * 100}%` }}></div>
                  <span className="text-xs text-text-muted transform -rotate-45 origin-center">
                    {stat.month.split(' ')[0]}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 text-center">
              <p className="text-sm text-text-muted">Revenus mensuels (FCFA)</p>
            </div>
          </div>

          {/* User Growth Chart */}
          <div className="card p-6">
            <h3 className="text-lg font-bold text-text mb-4 font-display">Croissance des utilisateurs</h3>
            <div className="h-64 flex items-end justify-between gap-2">
              {analyticsData.monthlyStats.map((stat, index) => (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-accent rounded-t" style={{ height: `${(stat.users / 60) * 100}%` }}></div>
                  <span className="text-xs text-text-muted transform -rotate-45 origin-center">
                    {stat.month.split(' ')[0]}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 text-center">
              <p className="text-sm text-text-muted">Nouveaux utilisateurs</p>
            </div>
          </div>
        </section>

        {/* Distribution Charts */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Property Types */}
          <div className="card p-6">
            <h3 className="text-lg font-bold text-text mb-4 font-display">Types de biens</h3>
            <div className="space-y-3">
              {Object.entries(analyticsData.propertyTypeStats).map(([type, count]) => (
                <div key={type} className="flex items-center justify-between">
                  <span className="text-sm text-text capitalize">{type}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-border rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full" 
                        style={{ width: `${(count / mockProperties.length) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-text">{count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cities */}
          <div className="card p-6">
            <h3 className="text-lg font-bold text-text mb-4 font-display">Villes populaires</h3>
            <div className="space-y-3">
              {Object.entries(analyticsData.cityStats)
                .sort(([,a], [,b]) => b - a)
                .slice(0, 5)
                .map(([city, count]) => (
                  <div key={city} className="flex items-center justify-between">
                    <span className="text-sm text-text">{city}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-border rounded-full h-2">
                        <div 
                          className="bg-success h-2 rounded-full" 
                          style={{ width: `${(count / mockProperties.length) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-text">{count}</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Transaction Types */}
          <div className="card p-6">
            <h3 className="text-lg font-bold text-text mb-4 font-display">Transactions</h3>
            <div className="space-y-3">
              {Object.entries(analyticsData.transactionStats).map(([type, count]) => (
                <div key={type} className="flex items-center justify-between">
                  <span className="text-sm text-text capitalize">
                    {type === 'louer' ? 'Location' : 'Vente'}
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-border rounded-full h-2">
                      <div 
                        className="bg-warning h-2 rounded-full" 
                        style={{ width: `${(count / mockProperties.length) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-text">{count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Key Metrics */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card p-6">
            <h3 className="text-lg font-bold text-text mb-4 font-display">Prix moyen</h3>
            <p className="text-2xl font-bold text-primary font-display">{formatPrice(avgPropertyPrice)}</p>
            <p className="text-sm text-text-muted">Par bien</p>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-bold text-text mb-4 font-display">Temps moyen de location</h3>
            <p className="text-2xl font-bold text-accent font-display">{avgTimeToRent} jours</p>
            <p className="text-sm text-text-muted">Pour trouver un locataire</p>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-bold text-text mb-4 font-display">Taux de satisfaction</h3>
            <p className="text-2xl font-bold text-success font-display">94%</p>
            <p className="text-sm text-text-muted">Utilisateurs satisfaits</p>
          </div>
        </section>

        {/* Recent Activity */}
        <section>
          <div className="card p-6">
            <h3 className="text-lg font-bold text-text mb-4 font-display">Activité récente</h3>
            <div className="space-y-3">
              {analyticsData.recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center gap-4 p-3 bg-background rounded-lg">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-sm">{activity.icon}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-text">{activity.message}</p>
                    <p className="text-xs text-text-muted">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
