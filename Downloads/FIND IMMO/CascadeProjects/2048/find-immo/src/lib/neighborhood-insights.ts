// Neighborhood Insights and Ratings for FIND Immo

interface NeighborhoodData {
  id: string
  name: string
  city: string
  coordinates: { lat: number; lng: number }
  boundaries: Array<{ lat: number; lng: number }>
  population: number
  area: number // in km²
  density: number // people per km²
}

interface NeighborhoodRating {
  id: string
  neighborhoodId: string
  category: 'safety' | 'schools' | 'transport' | 'shopping' | 'healthcare' | 'recreation' | 'noise' | 'cleanliness' | 'community'
  score: number // 0-100
  reviews: number
  averageRating: number
  lastUpdated: number
  trend: 'improving' | 'stable' | 'declining'
}

interface NeighborhoodInsight {
  id: string
  neighborhoodId: string
  type: 'demographic' | 'economic' | 'infrastructure' | 'lifestyle' | 'investment'
  title: string
  description: string
  data: any
  confidence: number
  impact: 'high' | 'medium' | 'low'
  actionable: boolean
  createdAt: number
}

interface PropertyNeighborhoodAnalysis {
  propertyId: string
  neighborhoodId: string
  walkScore: number
  transitScore: number
  bikeScore: number
  schoolScore: number
  shoppingScore: number
  restaurantScore: number
  nightlifeScore: number
  parksScore: number
  safetyScore: number
  noiseLevel: number
  airQuality: number
  demographics: {
    ageDistribution: Record<string, number>
    incomeLevel: 'low' | 'medium' | 'high'
    familyTypes: Record<string, number>
    educationLevel: Record<string, number>
  }
  nearbyAmenities: Array<{
    type: string
    name: string
    distance: number // in meters
    rating: number
  }>
  commuteTimes: Record<string, number> // in minutes
  marketTrends: {
    priceGrowth: number // annual percentage
    demandIndex: number
    inventoryLevel: 'low' | 'medium' | 'high'
    averageDaysOnMarket: number
  }
}

class NeighborhoodInsightsService {
  private neighborhoods: Map<string, NeighborhoodData> = new Map()
  private ratings: Map<string, NeighborhoodRating[]> = new Map()
  private insights: Map<string, NeighborhoodInsight[]> = new Map()

  constructor() {
    this.initializeNeighborhoods()
    this.initializeRatings()
  }

  private initializeNeighborhoods() {
    // Initialize with Gabon neighborhoods data
    const gabonNeighborhoods: NeighborhoodData[] = [
      {
        id: 'libreville-angondje',
        name: 'Angondjé',
        city: 'Libreville',
        coordinates: { lat: 0.4162, lng: 9.4675 },
        boundaries: [
          { lat: 0.4200, lng: 9.4600 },
          { lat: 0.4200, lng: 9.4750 },
          { lat: 0.4124, lng: 9.4750 },
          { lat: 0.4124, lng: 9.4600 }
        ],
        population: 15000,
        area: 12.5,
        density: 1200
      },
      {
        id: 'libreville-batterie',
        name: 'Batterie',
        city: 'Libreville',
        coordinates: { lat: 0.3924, lng: 9.4556 },
        boundaries: [
          { lat: 0.3950, lng: 9.4500 },
          { lat: 0.3950, lng: 9.4600 },
          { lat: 0.3898, lng: 9.4600 },
          { lat: 0.3898, lng: 9.4500 }
        ],
        population: 8000,
        area: 8.2,
        density: 976
      },
      {
        id: 'libreville-owendo',
        name: 'Owendo',
        city: 'Libreville',
        coordinates: { lat: 0.4352, lng: 9.4428 },
        boundaries: [
          { lat: 0.4380, lng: 9.4400 },
          { lat: 0.4380, lng: 9.4450 },
          { lat: 0.4324, lng: 9.4450 },
          { lat: 0.4324, lng: 9.4400 }
        ],
        population: 12000,
        area: 10.8,
        density: 1111
      },
      {
        id: 'port-gentil-centre',
        name: 'Centre-ville',
        city: 'Port-Gentil',
        coordinates: { lat: -0.8927, lng: 11.4337 },
        boundaries: [
          { lat: -0.8900, lng: 11.4300 },
          { lat: -0.8900, lng: 11.4370 },
          { lat: -0.8954, lng: 11.4370 },
          { lat: -0.8954, lng: 11.4300 }
        ],
        population: 25000,
        area: 15.2,
        density: 1645
      },
      {
        id: 'franceville-centre',
        name: 'Centre-ville',
        city: 'Franceville',
        coordinates: { lat: -1.6333, lng: 13.5833 },
        boundaries: [
          { lat: -1.6300, lng: 13.5800 },
          { lat: -1.6300, lng: 13.5860 },
          { lat: -1.6366, lng: 13.5860 },
          { lat: -1.6366, lng: 13.5800 }
        ],
        population: 18000,
        area: 12.0,
        density: 1500
      }
    ]

    gabonNeighborhoods.forEach(neighborhood => {
      this.neighborhoods.set(neighborhood.id, neighborhood)
    })
  }

  private initializeRatings() {
    // Initialize ratings for each neighborhood
    const ratingsData: Record<string, NeighborhoodRating[]> = {
      'libreville-angondje': [
        { id: 'safety-1', neighborhoodId: 'libreville-angondje', category: 'safety', score: 85, reviews: 234, averageRating: 4.2, lastUpdated: Date.now() - 7 * 24 * 60 * 60 * 1000, trend: 'stable' },
        { id: 'schools-1', neighborhoodId: 'libreville-angondje', category: 'schools', score: 78, reviews: 156, averageRating: 3.9, lastUpdated: Date.now() - 5 * 24 * 60 * 60 * 1000, trend: 'improving' },
        { id: 'transport-1', neighborhoodId: 'libreville-angondje', category: 'transport', score: 92, reviews: 189, averageRating: 4.6, lastUpdated: Date.now() - 3 * 24 * 60 * 60 * 1000, trend: 'improving' },
        { id: 'shopping-1', neighborhoodId: 'libreville-angondje', category: 'shopping', score: 88, reviews: 267, averageRating: 4.4, lastUpdated: Date.now() - 2 * 24 * 60 * 60 * 1000, trend: 'stable' },
        { id: 'healthcare-1', neighborhoodId: 'libreville-angondje', category: 'healthcare', score: 75, reviews: 98, averageRating: 3.8, lastUpdated: Date.now() - 10 * 24 * 60 * 60 * 1000, trend: 'declining' }
      ],
      'libreville-batterie': [
        { id: 'safety-2', neighborhoodId: 'libreville-batterie', category: 'safety', score: 72, reviews: 145, averageRating: 3.6, lastUpdated: Date.now() - 14 * 24 * 60 * 60 * 1000, trend: 'declining' },
        { id: 'schools-2', neighborhoodId: 'libreville-batterie', category: 'schools', score: 65, reviews: 89, averageRating: 3.2, lastUpdated: Date.now() - 8 * 24 * 60 * 60 * 1000, trend: 'stable' },
        { id: 'transport-2', neighborhoodId: 'libreville-batterie', category: 'transport', score: 68, reviews: 123, averageRating: 3.4, lastUpdated: Date.now() - 6 * 24 * 60 * 60 * 1000, trend: 'improving' }
      ]
    }

    Object.entries(ratingsData).forEach(([neighborhoodId, ratings]) => {
      this.ratings.set(neighborhoodId, ratings)
    })
  }

  // Get neighborhood by ID
  getNeighborhood(neighborhoodId: string): NeighborhoodData | null {
    return this.neighborhoods.get(neighborhoodId) || null
  }

  // Get all neighborhoods in a city
  getNeighborhoodsByCity(city: string): NeighborhoodData[] {
    return Array.from(this.neighborhoods.values()).filter(n => n.city === city)
  }

  // Get neighborhood ratings
  getNeighborhoodRatings(neighborhoodId: string): NeighborhoodRating[] {
    return this.ratings.get(neighborhoodId) || []
  }

  // Get overall neighborhood score
  getNeighborhoodScore(neighborhoodId: string): number {
    const ratings = this.getNeighborhoodRatings(neighborhoodId)
    if (ratings.length === 0) return 0

    const weightedScores = ratings.map(rating => {
      const weights: Record<string, number> = {
        safety: 0.25,
        schools: 0.20,
        transport: 0.15,
        shopping: 0.15,
        healthcare: 0.15,
        recreation: 0.10
      }
      return rating.score * (weights[rating.category] || 0.10)
    })

    return Math.round(weightedScores.reduce((sum, score) => sum + score, 0) / ratings.length)
  }

  // Analyze property neighborhood
  async analyzePropertyNeighborhood(propertyId: string, propertyCoordinates: { lat: number; lng: number }): Promise<PropertyNeighborhoodAnalysis> {
    const neighborhood = this.findNeighborhoodByCoordinates(propertyCoordinates)
    if (!neighborhood) {
      throw new Error('Neighborhood not found')
    }

    const ratings = this.getNeighborhoodRatings(neighborhood.id)
    
    // Calculate walkability and transit scores
    const walkScore = await this.calculateWalkScore(propertyCoordinates)
    const transitScore = await this.calculateTransitScore(propertyCoordinates)
    const bikeScore = await this.calculateBikeScore(propertyCoordinates)

    // Get amenity scores from ratings
    const schoolScore = this.getRatingByCategory(ratings, 'schools')
    const shoppingScore = this.getRatingByCategory(ratings, 'shopping')
    const restaurantScore = this.getRatingByCategory(ratings, 'shopping') * 0.8 // Slightly lower for restaurants
    const parksScore = this.getRatingByCategory(ratings, 'recreation')
    const safetyScore = this.getRatingByCategory(ratings, 'safety')

    // Get nearby amenities
    const nearbyAmenities = await this.getNearbyAmenities(propertyCoordinates)

    // Calculate noise level and air quality
    const noiseLevel = await this.calculateNoiseLevel(propertyCoordinates)
    const airQuality = await this.calculateAirQuality(propertyCoordinates)

    // Get demographics
    const demographics = await this.getNeighborhoodDemographics(neighborhood.id)

    // Calculate commute times
    const commuteTimes = await this.calculateCommuteTimes(propertyCoordinates)

    // Get market trends
    const marketTrends = await this.getNeighborhoodMarketTrends(neighborhood.id)

    return {
      propertyId,
      neighborhoodId: neighborhood.id,
      walkScore,
      transitScore,
      bikeScore,
      schoolScore,
      shoppingScore,
      restaurantScore,
      nightlifeScore: restaurantScore * 0.9,
      parksScore,
      safetyScore,
      noiseLevel,
      airQuality,
      demographics,
      nearbyAmenities,
      commuteTimes,
      marketTrends
    }
  }

  // Generate neighborhood insights
  async generateNeighborhoodInsights(neighborhoodId: string): Promise<NeighborhoodInsight[]> {
    const insights: NeighborhoodInsight[] = []
    const neighborhood = this.getNeighborhood(neighborhoodId)
    const ratings = this.getNeighborhoodRatings(neighborhoodId)

    if (!neighborhood) return insights

    // Demographic insights
    const demographics = await this.getNeighborhoodDemographics(neighborhoodId)
    if (demographics.ageDistribution['25-34'] > 0.3) {
      insights.push({
        id: `demo-${Date.now()}`,
        neighborhoodId,
        type: 'demographic',
        title: 'Quartier jeune et dynamique',
        description: 'Forte proportion de jeunes professionnels (25-34 ans)',
        data: demographics,
        confidence: 0.85,
        impact: 'medium',
        actionable: true,
        createdAt: Date.now()
      })
    }

    // Economic insights
    const marketTrends = await this.getNeighborhoodMarketTrends(neighborhoodId)
    if (marketTrends.priceGrowth > 0.08) {
      insights.push({
        id: `econ-${Date.now()}`,
        neighborhoodId,
        type: 'economic',
        title: 'Forte croissance immobilière',
        description: `Les prix ont augmenté de ${(marketTrends.priceGrowth * 100).toFixed(1)}% cette année`,
        data: marketTrends,
        confidence: 0.90,
        impact: 'high',
        actionable: true,
        createdAt: Date.now()
      })
    }

    // Infrastructure insights
    const transportRating = this.getRatingByCategory(ratings, 'transport')
    if (transportRating < 60) {
      insights.push({
        id: `infra-${Date.now()}`,
        neighborhoodId,
        type: 'infrastructure',
        title: 'Transports en amélioration',
        description: 'Nouveaux projets de transport en cours',
        data: { transportRating, projects: ['Tramway', 'Bus rapid transit'] },
        confidence: 0.75,
        impact: 'medium',
        actionable: true,
        createdAt: Date.now()
      })
    }

    // Lifestyle insights
    const recreationRating = this.getRatingByCategory(ratings, 'recreation')
    const shoppingRating = this.getRatingByCategory(ratings, 'shopping')
    if (recreationRating > 80 && shoppingRating > 80) {
      insights.push({
        id: `lifestyle-${Date.now()}`,
        neighborhoodId,
        type: 'lifestyle',
        title: 'Quartier très vivant',
        description: 'Excellent accès aux loisirs et commerces',
        data: { recreationRating, shoppingRating },
        confidence: 0.95,
        impact: 'medium',
        actionable: false,
        createdAt: Date.now()
      })
    }

    // Investment insights
    const overallScore = this.getNeighborhoodScore(neighborhoodId)
    if (overallScore > 85 && marketTrends.demandIndex > 0.8) {
      insights.push({
        id: `invest-${Date.now()}`,
        neighborhoodId,
        type: 'investment',
        title: 'Opportunité d\'investissement',
        description: 'Quartier attractif avec forte demande',
        data: { overallScore, demandIndex: marketTrends.demandIndex },
        confidence: 0.88,
        impact: 'high',
        actionable: true,
        createdAt: Date.now()
      })
    }

    return insights
  }

  // Compare neighborhoods
  compareNeighborhoods(neighborhoodIds: string[]): Array<{
    id: string
    name: string
    overallScore: number
    categories: Record<string, number>
    strengths: string[]
    weaknesses: string[]
    recommendation: string
  }> {
    return neighborhoodIds.map(id => {
      const neighborhood = this.getNeighborhood(id)
      const ratings = this.getNeighborhoodRatings(id)
      const overallScore = this.getNeighborhoodScore(id)

      const categories: Record<string, number> = {}
      ratings.forEach(rating => {
        categories[rating.category] = rating.score
      })

      const strengths: string[] = []
      const weaknesses: string[] = []

      Object.entries(categories).forEach(([category, score]) => {
        if (score >= 80) {
          strengths.push(this.getCategoryName(category))
        } else if (score < 60) {
          weaknesses.push(this.getCategoryName(category))
        }
      })

      let recommendation = ''
      if (overallScore >= 85) {
        recommendation = 'Excellent quartier, très recherché'
      } else if (overallScore >= 70) {
        recommendation = 'Bon quartier avec bon potentiel'
      } else if (overallScore >= 60) {
        recommendation = 'Quartier correct, en développement'
      } else {
        recommendation = 'Quartier nécessitant des améliorations'
      }

      return {
        id,
        name: neighborhood?.name || 'Inconnu',
        overallScore,
        categories,
        strengths,
        weaknesses,
        recommendation
      }
    })
  }

  // Helper methods
  private findNeighborhoodByCoordinates(coordinates: { lat: number; lng: number }): NeighborhoodData | null {
    for (const neighborhood of this.neighborhoods.values()) {
      if (this.isPointInPolygon(coordinates, neighborhood.boundaries)) {
        return neighborhood
      }
    }
    return null
  }

  private isPointInPolygon(point: { lat: number; lng: number }, polygon: Array<{ lat: number; lng: number }>): boolean {
    let inside = false
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
      const xi = polygon[i].lng, yi = polygon[i].lat
      const xj = polygon[j].lng, yj = polygon[j].lat
      
      const intersect = ((yi > point.lat) !== (yj > point.lat))
          && (point.lng < (xj - xi) * (point.lat - yi) / (yj - yi) + xi)
      
      if (intersect) inside = !inside
    }
    return inside
  }

  private getRatingByCategory(ratings: NeighborhoodRating[], category: string): number {
    const rating = ratings.find(r => r.category === category)
    return rating ? rating.score : 50 // Default score
  }

  private getCategoryName(category: string): string {
    const names: Record<string, string> = {
      safety: 'Sécurité',
      schools: 'Écoles',
      transport: 'Transports',
      shopping: 'Commerces',
      healthcare: 'Santé',
      recreation: 'Loisirs',
      noise: 'Niveau de bruit',
      cleanliness: 'Propreté',
      community: 'Communauté'
    }
    return names[category] || category
  }

  // Mock calculation methods (in production, use real APIs)
  private async calculateWalkScore(coordinates: { lat: number; lng: number }): Promise<number> {
    return 75 + Math.random() * 20
  }

  private async calculateTransitScore(coordinates: { lat: number; lng: number }): Promise<number> {
    return 70 + Math.random() * 25
  }

  private async calculateBikeScore(coordinates: { lat: number; lng: number }): Promise<number> {
    return 65 + Math.random() * 30
  }

  private async getNearbyAmenities(coordinates: { lat: number; lng: number }): Promise<any[]> {
    return [
      { type: 'school', name: 'École primaire Angondjé', distance: 500, rating: 4.2 },
      { type: 'supermarket', name: 'Supermarché Casino', distance: 300, rating: 4.0 },
      { type: 'hospital', name: 'Hôpital d\'Angondjé', distance: 1200, rating: 3.8 },
      { type: 'park', name: 'Parc de la Mairie', distance: 200, rating: 4.5 }
    ]
  }

  private async calculateNoiseLevel(coordinates: { lat: number; lng: number }): Promise<number> {
    return 30 + Math.random() * 40 // 30-70 dB
  }

  private async calculateAirQuality(coordinates: { lat: number; lng: number }): Promise<number> {
    return 60 + Math.random() * 30 // Air quality index
  }

  private async getNeighborhoodDemographics(neighborhoodId: string): Promise<any> {
    return {
      ageDistribution: {
        '0-14': 0.25,
        '15-24': 0.20,
        '25-34': 0.30,
        '35-44': 0.15,
        '45-54': 0.07,
        '55+': 0.03
      },
      incomeLevel: 'medium',
      familyTypes: {
        'single': 0.35,
        'couple': 0.40,
        'family': 0.25
      },
      educationLevel: {
        'primary': 0.30,
        'secondary': 0.40,
        'university': 0.30
      }
    }
  }

  private async calculateCommuteTimes(coordinates: { lat: number; lng: number }): Promise<Record<string, number>> {
    return {
      'centre-ville': 15,
      'aeroport': 25,
      'gare': 20,
      'hopital': 10,
      'ecole': 8
    }
  }

  private async getNeighborhoodMarketTrends(neighborhoodId: string): Promise<any> {
    return {
      priceGrowth: 0.06 + Math.random() * 0.04, // 6-10%
      demandIndex: 0.7 + Math.random() * 0.2,
      inventoryLevel: Math.random() > 0.5 ? 'low' : 'medium',
      averageDaysOnMarket: 45 + Math.random() * 30
    }
  }

  // Add user review
  async addNeighborhoodReview(
    neighborhoodId: string,
    userId: string,
    category: NeighborhoodRating['category'],
    rating: number,
    comment: string
  ): Promise<{ success: boolean; reviewId?: string; error?: string }> {
    try {
      const review: NeighborhoodRating = {
        id: `review-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        neighborhoodId,
        category,
        score: rating,
        reviews: 1,
        averageRating: rating,
        lastUpdated: Date.now(),
        trend: 'stable'
      }

      // Update ratings
      const currentRatings = this.ratings.get(neighborhoodId) || []
      currentRatings.push(review)
      this.ratings.set(neighborhoodId, currentRatings)

      return { success: true, reviewId: review.id }
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      }
    }
  }

  // Get neighborhood recommendations
  getNeighborhoodRecommendations(
    preferences: {
      budget?: number
      propertyType?: string
      lifestyle?: 'urban' | 'suburban' | 'quiet'
      priorities?: Array<'safety' | 'schools' | 'transport' | 'shopping'>
    }
  ): Array<{
    neighborhood: NeighborhoodData
    score: number
    reasons: string[]
    matchPercentage: number
  }> {
    const recommendations: Array<{
      neighborhood: NeighborhoodData
      score: number
      reasons: string[]
      matchPercentage: number
    }> = []

    for (const neighborhood of this.neighborhoods.values()) {
      const ratings = this.getNeighborhoodRatings(neighborhood.id)
      let score = 0
      const reasons: string[] = []

      // Safety priority
      if (preferences.priorities?.includes('safety')) {
        const safetyScore = this.getRatingByCategory(ratings, 'safety')
        score += safetyScore * 0.3
        if (safetyScore > 80) reasons.push('Très bon niveau de sécurité')
      }

      // Schools priority
      if (preferences.priorities?.includes('schools')) {
        const schoolScore = this.getRatingByCategory(ratings, 'schools')
        score += schoolScore * 0.25
        if (schoolScore > 75) reasons.push('Écoles de qualité')
      }

      // Transport priority
      if (preferences.priorities?.includes('transport')) {
        const transportScore = this.getRatingByCategory(ratings, 'transport')
        score += transportScore * 0.2
        if (transportScore > 75) reasons.push('Excellent réseau de transport')
      }

      // Shopping priority
      if (preferences.priorities?.includes('shopping')) {
        const shoppingScore = this.getRatingByCategory(ratings, 'shopping')
        score += shoppingScore * 0.15
        if (shoppingScore > 80) reasons.push('Commerces à proximité')
      }

      // Lifestyle preference
      if (preferences.lifestyle === 'urban') {
        const urbanScore = (this.getRatingByCategory(ratings, 'transport') + 
                          this.getRatingByCategory(ratings, 'shopping') + 
                          this.getRatingByCategory(ratings, 'recreation')) / 3
        score += urbanScore * 0.1
      } else if (preferences.lifestyle === 'quiet') {
        const quietScore = 100 - this.getRatingByCategory(ratings, 'noise')
        score += quietScore * 0.1
        if (quietScore > 70) reasons.push('Quartier calme')
      }

      const matchPercentage = Math.min(score, 100)
      
      if (matchPercentage > 60) {
        recommendations.push({
          neighborhood,
          score,
          reasons,
          matchPercentage
        })
      }
    }

    return recommendations
      .sort((a, b) => b.score - a.score)
      .slice(0, 5) // Top 5 recommendations
  }
}

export type { 
  NeighborhoodData, 
  NeighborhoodRating, 
  NeighborhoodInsight, 
  PropertyNeighborhoodAnalysis 
}
export { NeighborhoodInsightsService }
export default NeighborhoodInsightsService
