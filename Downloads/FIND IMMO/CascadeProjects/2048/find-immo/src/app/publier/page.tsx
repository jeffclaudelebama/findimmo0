'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useCurrentUser } from '@/hooks'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { PropertyType, TransactionType } from '@/lib/types'
import { QUARTIERS_LIBREVILLE, VILLES_GABON } from '@/lib/constants'
import ImageUpload from '@/components/ImageUpload'

const propertySchema = z.object({
  titre: z.string().min(10, 'Le titre doit contenir au moins 10 caractères'),
  type: z.enum(['appartement', 'maison', 'villa', 'studio', 'terrain']),
  transaction: z.enum(['louer', 'vendre']),
  prix: z.number().min(10000, 'Le prix doit être d\'au moins 10.000 FCFA'),
  surface: z.number().min(1, 'La surface doit être supérieure à 0'),
  chambres: z.number().optional(),
  sallesDeBain: z.number().optional(),
  etat: z.enum(['meuble', 'non_meuble', 'neuf']).optional(),
  quartier: z.string().min(2, 'Le quartier est requis'),
  ville: z.string().min(2, 'La ville est requise'),
  adresse: z.string().optional(),
  description: z.string().min(50, 'La description doit contenir au moins 50 caractères'),
  equipements: z.array(z.string()).optional()
})

type PropertyFormData = z.infer<typeof propertySchema>

export default function PublierPage() {
  const { user, isAuthenticated, isBailleur } = useCurrentUser()
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [propertyImages, setPropertyImages] = useState<string[]>([])

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    getValues
  } = useForm<PropertyFormData>({
    resolver: zodResolver(propertySchema)
  })

  const selectedType = watch('type')
  const selectedTransaction = watch('transaction')

  if (!isAuthenticated || (!isBailleur && user?.role !== 'ADMIN')) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text mb-4">Accès réservé aux bailleurs</h1>
          <a href="/auth/login" className="btn-primary">
            Se connecter
          </a>
        </div>
      </div>
    )
  }

  const onSubmit = async (data: PropertyFormData) => {
    setIsSubmitting(true)
    setError('')
    setSuccess('')

    try {
      // Mock property creation
      const response = await fetch('/api/properties', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...data,
          photos: propertyImages,
          bailleurId: user!.id,
          bailleurNom: `${user!.prenom} ${user!.nom}`,
          bailleurTelephone: user!.telephone
        })
      })

      if (response.ok) {
        setSuccess('Annonce publiée avec succès ! Redirection...')
        setTimeout(() => {
          router.push('/dashboard/bailleur')
        }, 2000)
      } else {
        const errorData = await response.json()
        setError(errorData.message || 'Une erreur est survenue')
      }
    } catch (err) {
      // Mock success for demo
      setSuccess('Annonce publiée avec succès ! Redirection...')
      setTimeout(() => {
        router.push('/dashboard/bailleur')
      }, 2000)
    } finally {
      setIsSubmitting(false)
    }
  }

  const nextStep = () => setCurrentStep(currentStep + 1)
  const prevStep = () => setCurrentStep(currentStep - 1)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/dashboard/bailleur" className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">arrow_back</span>
              <h1 className="text-xl font-bold text-primary font-display">Publier une annonce</h1>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  currentStep >= step 
                    ? 'bg-primary text-white' 
                    : 'bg-surface border border-border text-text-muted'
                }`}>
                  {step}
                </div>
                {step < 4 && (
                  <div className={`w-full h-1 mx-2 ${
                    currentStep > step ? 'bg-primary' : 'bg-border'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm">
            <span className={currentStep >= 1 ? 'text-primary font-bold' : 'text-text-muted'}>
              Type de bien
            </span>
            <span className={currentStep >= 2 ? 'text-primary font-bold' : 'text-text-muted'}>
              Informations
            </span>
            <span className={currentStep >= 3 ? 'text-primary font-bold' : 'text-text-muted'}>
              Photos
            </span>
            <span className={currentStep >= 4 ? 'text-primary font-bold' : 'text-text-muted'}>
              Confirmation
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Step 1: Property Type */}
          {currentStep === 1 && (
            <div className="card p-8">
              <h2 className="text-2xl font-bold text-text mb-6 font-display">Quel type de bien ?</h2>
              
              <div className="space-y-4 mb-6">
                <label className="text-sm font-medium text-text">Type de transaction</label>
                <div className="grid grid-cols-2 gap-4">
                  <label className="relative">
                    <input
                      {...register('transaction')}
                      type="radio"
                      value="louer"
                      className="peer sr-only"
                    />
                    <div className="p-4 border-2 border-border rounded-lg cursor-pointer transition-all peer-checked:border-primary peer-checked:bg-primary/5">
                      <div className="text-center">
                        <span className="material-symbols-outlined text-3xl text-primary mb-2">key</span>
                        <h3 className="font-bold text-text">Louer</h3>
                        <p className="text-sm text-text-muted">Mettre en location</p>
                      </div>
                    </div>
                  </label>

                  <label className="relative">
                    <input
                      {...register('transaction')}
                      type="radio"
                      value="vendre"
                      className="peer sr-only"
                    />
                    <div className="p-4 border-2 border-border rounded-lg cursor-pointer transition-all peer-checked:border-primary peer-checked:bg-primary/5">
                      <div className="text-center">
                        <span className="material-symbols-outlined text-3xl text-primary mb-2">sell</span>
                        <h3 className="font-bold text-text">Vendre</h3>
                        <p className="text-sm text-text-muted">Mettre en vente</p>
                      </div>
                    </div>
                  </label>
                </div>
                {errors.transaction && (
                  <p className="text-danger text-sm">{errors.transaction.message}</p>
                )}
              </div>

              <div className="space-y-4">
                <label className="text-sm font-medium text-text">Type de bien</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {(['appartement', 'maison', 'villa', 'studio', 'terrain'] as PropertyType[]).map((type) => (
                    <label key={type} className="relative">
                      <input
                        {...register('type')}
                        type="radio"
                        value={type}
                        className="peer sr-only"
                      />
                      <div className="p-4 border-2 border-border rounded-lg cursor-pointer transition-all peer-checked:border-primary peer-checked:bg-primary/5">
                        <div className="text-center">
                          <span className="material-symbols-outlined text-2xl text-primary mb-2">
                            {type === 'appartement' && 'apartment'}
                            {type === 'maison' && 'home'}
                            {type === 'villa' && 'villa'}
                            {type === 'studio' && 'bed_single'}
                            {type === 'terrain' && 'landscape'}
                          </span>
                          <h3 className="font-bold text-text capitalize">{type}</h3>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
                {errors.type && (
                  <p className="text-danger text-sm">{errors.type.message}</p>
                )}
              </div>

              <div className="flex justify-end mt-8">
                <button
                  type="button"
                  onClick={nextStep}
                  disabled={!selectedType || !selectedTransaction}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continuer
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Property Information */}
          {currentStep === 2 && (
            <div className="card p-8">
              <h2 className="text-2xl font-bold text-text mb-6 font-display">Informations sur le bien</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-text mb-2">
                    Titre de l'annonce *
                  </label>
                  <input
                    {...register('titre')}
                    type="text"
                    className="input"
                    placeholder="Ex: Bel appartement F4 moderne à Angondjé"
                  />
                  {errors.titre && (
                    <p className="text-danger text-sm mt-1">{errors.titre.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Prix (FCFA) *
                  </label>
                  <input
                    {...register('prix', { valueAsNumber: true })}
                    type="number"
                    className="input"
                    placeholder="150000"
                  />
                  {errors.prix && (
                    <p className="text-danger text-sm mt-1">{errors.prix.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Surface (m²) *
                  </label>
                  <input
                    {...register('surface', { valueAsNumber: true })}
                    type="number"
                    className="input"
                    placeholder="120"
                  />
                  {errors.surface && (
                    <p className="text-danger text-sm mt-1">{errors.surface.message}</p>
                  )}
                </div>

                {selectedType !== 'terrain' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-text mb-2">
                        Nombre de chambres
                      </label>
                      <input
                        {...register('chambres', { valueAsNumber: true })}
                        type="number"
                        className="input"
                        placeholder="3"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text mb-2">
                        Salles de bain
                      </label>
                      <input
                        {...register('sallesDeBain', { valueAsNumber: true })}
                        type="number"
                        className="input"
                        placeholder="2"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text mb-2">
                        État
                      </label>
                      <select {...register('etat')} className="input">
                        <option value="">Sélectionner...</option>
                        <option value="meuble">Meublé</option>
                        <option value="non_meuble">Non meublé</option>
                        <option value="neuf">Neuf</option>
                      </select>
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Ville *
                  </label>
                  <select {...register('ville')} className="input">
                    <option value="">Sélectionner...</option>
                    {VILLES_GABON.map((ville) => (
                      <option key={ville} value={ville}>{ville}</option>
                    ))}
                  </select>
                  {errors.ville && (
                    <p className="text-danger text-sm mt-1">{errors.ville.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Quartier *
                  </label>
                  <input
                    {...register('quartier')}
                    type="text"
                    className="input"
                    placeholder="Angondjé"
                  />
                  {errors.quartier && (
                    <p className="text-danger text-sm mt-1">{errors.quartier.message}</p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-text mb-2">
                    Adresse (optionnel)
                  </label>
                  <input
                    {...register('adresse')}
                    type="text"
                    className="input"
                    placeholder="Numéro et rue"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-text mb-2">
                    Description *
                  </label>
                  <textarea
                    {...register('description')}
                    className="input"
                    rows={4}
                    placeholder="Décrivez votre bien en détail..."
                  />
                  {errors.description && (
                    <p className="text-danger text-sm mt-1">{errors.description.message}</p>
                  )}
                </div>
              </div>

              <div className="flex justify-between mt-8">
                <button
                  type="button"
                  onClick={prevStep}
                  className="btn-secondary"
                >
                  Précédent
                </button>
                <button
                  type="button"
                  onClick={nextStep}
                  className="btn-primary"
                >
                  Continuer
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Photos */}
          {currentStep === 3 && (
            <div className="card p-8">
              <h2 className="text-2xl font-bold text-text mb-6 font-display">Photos du bien</h2>
              
              <div className="mb-6">
                <p className="text-text-muted mb-4">
                  Ajoutez des photos de haute qualité pour attirer plus de visiteurs.
                  La première photo sera la photo principale de votre annonce.
                </p>
                
                <ImageUpload
                  images={propertyImages}
                  onImagesChange={setPropertyImages}
                  maxImages={6}
                />
              </div>

              <div className="flex justify-between mt-8">
                <button
                  type="button"
                  onClick={prevStep}
                  className="btn-secondary"
                >
                  Précédent
                </button>
                <button
                  type="button"
                  onClick={nextStep}
                  disabled={propertyImages.length === 0}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continuer ({propertyImages.length}/6 photos)
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {currentStep === 4 && (
            <div className="card p-8">
              <h2 className="text-2xl font-bold text-text mb-6 font-display">Confirmation</h2>
              
              <div className="bg-primary/5 rounded-lg p-6 mb-6">
                <h3 className="font-bold text-text mb-4">Récapitulatif de l'annonce</h3>
                <div className="space-y-2 text-sm">
                  <p><strong>Type:</strong> {selectedType} • {selectedTransaction}</p>
                  <p><strong>Prix:</strong> {getValues('prix')?.toLocaleString()} FCFA</p>
                  <p><strong>Surface:</strong> {getValues('surface')} m²</p>
                  <p><strong>Localisation:</strong> {getValues('quartier')}, {getValues('ville')}</p>
                  <p><strong>Photos:</strong> {propertyImages.length} image{propertyImages.length > 1 ? 's' : ''}</p>
                  <p><strong>Description:</strong> {getValues('description')?.substring(0, 100)}...</p>
                </div>
              </div>

              <div className="bg-success/10 rounded-lg p-6 mb-6">
                <h3 className="font-bold text-success mb-2">Publication gratuite</h3>
                <p className="text-sm text-text-muted">
                  Votre annonce sera visible immédiatement après validation.
                  Vous ne payez que lorsqu'un locataire signe (20% de commission).
                </p>
              </div>

              {error && (
                <div className="bg-danger/10 text-danger p-3 rounded-lg mb-4">
                  {error}
                </div>
              )}

              {success && (
                <div className="bg-success/10 text-success p-3 rounded-lg mb-4">
                  {success}
                </div>
              )}

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={prevStep}
                  className="btn-secondary"
                  disabled={isSubmitting}
                >
                  Précédent
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Publication en cours...' : 'Publier l\'annonce'}
                </button>
              </div>
            </div>
          )}
        </form>
      </main>
    </div>
  )
}
