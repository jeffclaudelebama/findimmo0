'use client'

import Link from 'next/link'
import { useCurrentUser, useVisitPass } from '@/hooks'
import { formatPrice } from '@/lib/utils'
import { mockProperties } from '@/lib/data/mock-properties'

export default function LocataireDashboard() {
  const { user, isAuthenticated } = useCurrentUser()
  const { hasPass, needsPass, canVisitUnlimited } = useVisitPass()

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text mb-4">Accès non autorisé</h1>
          <Link href="/auth/login" className="btn-primary">
            Se connecter
          </Link>
        </div>
      </div>
    )
  }

  // Mock data pour le dashboard
  const favoriteProperties = mockProperties.slice(0, 2)
  const recentVisits = mockProperties.slice(1, 3)
  const searchAlerts = [
    { id: '1', query: 'Appartement F4 Libreville', count: 3 },
    { id: '2', query: 'Maison Port-Gentil', count: 1 }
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
            Bonjour, {user.prenom} 👋
          </h2>
          <p className="text-text-muted">
            Trouvez votre futur logement au Gabon en toute confiance.
          </p>
        </section>

        {/* Visit Pass Status */}
        <section className="mb-8">
          {needsPass ? (
            <div className="bg-primary/10 border-2 border-primary/20 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2 font-display">
                    Accédez aux visites illimitées
                  </h3>
                  <p className="text-text-muted mb-4">
                    Obtenez votre Forfait Visites pour seulement 10.000 FCFA et visitez autant de biens que vous souhaitez jusqu'à votre signature.
                  </p>
                  <div className="flex items-center gap-4">
                    <span className="text-2xl font-bold text-primary font-display">
                      10.000 FCFA
                    </span>
                    <span className="text-sm text-text-muted">paiement unique</span>
                  </div>
                </div>
                <Link href="/paiement/forfait-visite" className="btn-primary">
                  Acheter maintenant
                </Link>
              </div>
            </div>
          ) : (
            <div className="bg-success/10 border-2 border-success/20 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-success text-3xl">verified</span>
                  <div>
                    <h3 className="text-xl font-bold text-success font-display">
                      Forfait Visites Actif ✅
                    </h3>
                    <p className="text-text-muted">
                      Vous pouvez visiter tous les biens sans limitation
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Quick Stats */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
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
                <p className="text-2xl font-bold text-text font-display">{recentVisits.length}</p>
                <p className="text-sm text-text-muted">Visites</p>
              </div>
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-success text-3xl">notifications</span>
              <div>
                <p className="text-2xl font-bold text-text font-display">{searchAlerts.length}</p>
                <p className="text-sm text-text-muted">Alertes</p>
              </div>
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-whatsapp text-3xl">chat</span>
              <div>
                <p className="text-2xl font-bold text-text font-display">2</p>
                <p className="text-sm text-text-muted">Messages</p>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Favorites */}
        <section className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-text font-display">Mes favoris</h3>
            <Link href="/favoris" className="text-primary font-bold hover:underline">
              Voir tout
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {favoriteProperties.map((property) => (
              <div key={property.id} className="card card-hover">
                <div className="flex gap-4">
                  <div className="w-32 h-32 rounded-lg overflow-hidden flex-shrink-0">
                    <img 
                      src={property.photos[0]} 
                      alt={property.titre}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-text mb-1 line-clamp-1">{property.titre}</h4>
                    <p className="text-sm text-text-muted mb-2">
                      {property.quartier}, {property.ville}
                    </p>
                    <div className="flex items-center gap-3 text-sm text-text-muted mb-2">
                      {property.chambres && (
                        <span>{property.chambres} Ch.</span>
                      )}
                      <span>{property.surface} m²</span>
                    </div>
                    <p className="text-lg font-bold text-primary font-display">
                      {formatPrice(property.prix)}
                      {property.transaction === 'louer' && <span className="text-sm text-text-muted"> /mois</span>}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Visits */}
        <section className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-text font-display">Visites récentes</h3>
            <Link href="/visites" className="text-primary font-bold hover:underline">
              Voir tout
            </Link>
          </div>
          <div className="space-y-4">
            {recentVisits.map((property) => (
              <div key={property.id} className="card p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-lg overflow-hidden">
                      <img 
                        src={property.photos[0]} 
                        alt={property.titre}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-text">{property.titre}</h4>
                      <p className="text-sm text-text-muted">
                        {property.quartier}, {property.ville}
                      </p>
                      <p className="text-xs text-success mt-1">Visite confirmée</p>
                    </div>
                  </div>
                  <Link href={`/bien/${property.id}`} className="btn-secondary">
                    Voir détails
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Search Alerts */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-text font-display">Mes alertes</h3>
            <Link href="/alertes" className="text-primary font-bold hover:underline">
              Gérer
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {searchAlerts.map((alert) => (
              <div key={alert.id} className="card p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-text">{alert.query}</h4>
                    <p className="text-sm text-text-muted">{alert.count} nouveaux biens</p>
                  </div>
                  <button className="text-primary hover:bg-primary/10 p-2 rounded-full transition-colors">
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Bottom Navigation Mobile */}
      <nav className="fixed bottom-0 left-0 right-0 md:hidden bg-surface/95 backdrop-blur-md border-t border-border px-4 py-2 z-50">
        <div className="flex justify-around items-center h-16">
          <Link href="/recherche" className="flex flex-col items-center text-text-muted">
            <span className="material-symbols-outlined">search</span>
            <span className="text-[10px] font-bold font-body">Recherche</span>
          </Link>
          <Link href="/favoris" className="flex flex-col items-center text-text-muted">
            <span className="material-symbols-outlined">favorite</span>
            <span className="text-[10px] font-bold font-body">Favoris</span>
          </Link>
          <Link href="/messages" className="flex flex-col items-center text-text-muted relative">
            <span className="material-symbols-outlined">forum</span>
            <span className="text-[10px] font-bold font-body">Messages</span>
            <span className="absolute top-0 right-2 w-2 h-2 bg-danger rounded-full"></span>
          </Link>
          <Link href="/dashboard/locataire" className="flex flex-col items-center text-primary">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="text-[10px] font-bold font-body">Dashboard</span>
          </Link>
        </div>
      </nav>
    </div>
  )
}
