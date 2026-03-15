// AI-powered property recommendations for FIND Immo

interface UserProfile {
  id: string
  role: string
  preferences: {
    priceRange: { min: number; max: number }
    preferredCities: string[]
    propertyTypes: string[]
    transactionType: string
    bedrooms: number
    surface: number
    amenities: string[]
    lifestyle: 'urban' | 'suburban' | 'rural' | 'luxury'
    commuteTime: number
    schools: boolean
    shopping: boolean
    transport: boolean
    nightlife: boolean
    parks: boolean
  }
  behavior: {
    viewedProperties: string[]
    favoriteProperties: string[]
    searchHistory: Array<{
      filters: any
      timestamp: number
      duration: number
    }>
    visitRequests: string[]
    messagesSent: string[]
    timeSpentOnProperty: Record<string, number>
  }
  demographics: {
    age: number
    income: number
    familySize: number
    occupation: string
  }
}

interface PropertyFeatures {
  id: string
  type: string
  transaction: string
  price: number
  surface: number
  bedrooms: number
  bathrooms: number
  city: string
  district: string
  coordinates: { lat: number; lng: number }
  amenities: string[]
  condition: string
  yearBuilt: number
  description: string
  photos: string[]
  views: number
  favorites: number
  contactRequests: number
  daysOnMarket: number
  priceHistory: Array<{ date: string; price: number }>
  neighborhoodScore: number
  transportScore: number
  schoolScore: number
  safetyScore: number
  shoppingScore: number
  nightlifeScore: number
  parksScore: number
}

interface RecommendationScore {
  propertyId: string
  score: number
  reasons: string[]
  confidence: number
  category: 'perfect_match' | 'great_value' | 'up_and_coming' | 'investment' | 'lifestyle'
}

class AIRecommendationEngine {
  private weights = {
    price: 0.25,
    location: 0.20,
    size: 0.15,
    amenities: 0.15,
    behavior: 0.15,
    market: 0.10
  }

  async generateRecommendations(
    userProfile: UserProfile,
    allProperties: PropertyFeatures[],
    limit: number = 10
  ): Promise<RecommendationScore[]> {
    const scores: RecommendationScore[] = []

    for (const property of allProperties) {
      const score = await this.calculatePropertyScore(userProfile, property)
      if (score.score > 0.3) { // Minimum threshold
        scores.push(score)
      }
    }

    // Sort by score and return top recommendations
    return scores
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
  }

  private async calculatePropertyScore(
    userProfile: UserProfile,
    property: PropertyFeatures
  ): Promise<RecommendationScore> {
    const reasons: string[] = []
    let totalScore = 0
    let confidence = 0.5

    // Price compatibility (25%)
    const priceScore = this.calculatePriceScore(userProfile.preferences.priceRange, property.price)
    totalScore += priceScore * this.weights.price
    if (priceScore > 0.8) {
      reasons.push('Excellent rapport qualité-prix')
      confidence += 0.1
    }

    // Location compatibility (20%)
    const locationScore = this.calculateLocationScore(userProfile, property)
    totalScore += locationScore * this.weights.location
    if (locationScore > 0.8) {
      reasons.push('Localisation idéale selon vos préférences')
    }

    // Size compatibility (15%)
    const sizeScore = this.calculateSizeScore(userProfile.preferences, property)
    totalScore += sizeScore * this.weights.size
    if (sizeScore > 0.8) {
      reasons.push('Surface parfaitement adaptée')
    }

    // Amenities compatibility (15%)
    const amenitiesScore = this.calculateAmenitiesScore(userProfile.preferences.amenities, property.amenities)
    totalScore += amenitiesScore * this.weights.amenities
    if (amenitiesScore > 0.8) {
      reasons.push('Équipements correspondant à vos besoins')
    }

    // Behavioral compatibility (15%)
    const behaviorScore = this.calculateBehaviorScore(userProfile.behavior, property.id)
    totalScore += behaviorScore * this.weights.behavior
    if (behaviorScore > 0.8) {
      reasons.push('Basé sur votre historique de recherche')
      confidence += 0.2
    }

    // Market analysis (10%)
    const marketScore = this.calculateMarketScore(property)
    totalScore += marketScore * this.weights.market
    if (marketScore > 0.8) {
      reasons.push('Bon investissement selon le marché')
    }

    // Category determination
    const category = this.determineCategory(totalScore, priceScore, marketScore, locationScore)
    
    // Additional category-specific reasons
    if (category === 'great_value') {
      reasons.push('Excellent valeur sur le marché')
    } else if (category === 'up_and_coming') {
      reasons.push('Quartier en pleine croissance')
    } else if (category === 'investment') {
      reasons.push('Potentiel de plus-value élevé')
    } else if (category === 'lifestyle') {
      reasons.push('Correspond parfaitement à votre style de vie')
    }

    return {
      propertyId: property.id,
      score: Math.min(totalScore, 1),
      reasons: [...new Set(reasons)], // Remove duplicates
      confidence: Math.min(confidence, 1),
      category
    }
  }

  private calculatePriceScore(priceRange: { min: number; max: number }, propertyPrice: number): number {
    if (propertyPrice < priceRange.min) return 0.9 // Under budget = good
    if (propertyPrice > priceRange.max) return 0.1 // Over budget = bad
    
    // Within budget - closer to middle is better
    const middle = (priceRange.min + priceRange.max) / 2
    const deviation = Math.abs(propertyPrice - middle)
    const range = priceRange.max - priceRange.min
    return Math.max(0, 1 - (deviation / range))
  }

  private calculateLocationScore(userProfile: UserProfile, property: PropertyFeatures): number {
    let score = 0

    // Preferred cities
    if (userProfile.preferences.preferredCities.includes(property.city)) {
      score += 0.5
    }

    // Lifestyle matching
    const lifestyleScores = {
      urban: property.transportScore + property.nightlifeScore + property.shoppingScore,
      suburban: property.schoolScore + property.parksScore + property.safetyScore,
      rural: property.parksScore + property.safetyScore,
      luxury: property.neighborhoodScore + property.shoppingScore
    }
    
    score += (lifestyleScores[userProfile.preferences.lifestyle] || 0) / 3

    // Proximity to points of interest
    if (userProfile.preferences.schools) score += property.schoolScore * 0.1
    if (userProfile.preferences.shopping) score += property.shoppingScore * 0.1
    if (userProfile.preferences.transport) score += property.transportScore * 0.1
    if (userProfile.preferences.parks) score += property.parksScore * 0.1

    return Math.min(score, 1)
  }

  private calculateSizeScore(preferences: any, property: PropertyFeatures): number {
    let score = 0

    // Bedrooms
    if (property.bedrooms >= preferences.bedrooms - 1 && property.bedrooms <= preferences.bedrooms + 1) {
      score += 0.4
    }

    // Surface
    const surfaceDiff = Math.abs(property.surface - preferences.surface)
    const surfaceScore = Math.max(0, 1 - (surfaceDiff / preferences.surface))
    score += surfaceScore * 0.6

    return score
  }

  private calculateAmenitiesScore(preferredAmenities: string[], propertyAmenities: string[]): number {
    if (preferredAmenities.length === 0) return 0.5 // No preference
    
    const matches = preferredAmenities.filter(amenity => 
      propertyAmenities.includes(amenity)
    ).length
    
    return matches / preferredAmenities.length
  }

  private calculateBehaviorScore(behavior: any, propertyId: string): number {
    let score = 0

    // Viewed similar properties
    const similarViewed = behavior.viewedProperties.filter((id: string) => id === propertyId).length
    score += Math.min(similarViewed * 0.2, 0.4)

    // Time spent on similar properties
    const timeSpent = behavior.timeSpentOnProperty[propertyId] || 0
    score += Math.min(timeSpent / 300000, 0.3) // 5 minutes max

    // Search history matching
    const matchingSearches = behavior.searchHistory.filter((search: any) => 
      this.matchesSearchCriteria(search.filters, propertyId)
    ).length
    score += Math.min(matchingSearches * 0.1, 0.3)

    return score
  }

  private calculateMarketScore(property: PropertyFeatures): number {
    let score = 0.5 // Base score

    // Days on market (lower is better)
    if (property.daysOnMarket < 30) score += 0.2
    else if (property.daysOnMarket < 90) score += 0.1

    // Price trends
    if (property.priceHistory.length > 1) {
      const recentPrice = property.priceHistory[property.priceHistory.length - 1].price
      const priceChange = (property.price - recentPrice) / recentPrice
      
      if (priceChange < -0.05) score += 0.2 // Price reduced
      else if (priceChange > 0.05) score -= 0.1 // Price increased
    }

    // Popularity metrics
    const viewRate = property.views / Math.max(property.daysOnMarket, 1)
    if (viewRate > 10) score += 0.1 // High interest

    const favoriteRate = property.favorites / Math.max(property.views, 1)
    if (favoriteRate > 0.1) score += 0.1 // High favorite rate

    return Math.min(score, 1)
  }

  private determineCategory(
    totalScore: number,
    priceScore: number,
    marketScore: number,
    locationScore: number
  ): RecommendationScore['category'] {
    if (totalScore > 0.9) return 'perfect_match'
    if (priceScore > 0.8 && marketScore > 0.7) return 'great_value'
    if (locationScore > 0.8 && marketScore > 0.6) return 'up_and_coming'
    if (marketScore > 0.8) return 'investment'
    return 'lifestyle'
  }

  private matchesSearchCriteria(filters: any, propertyId: string): boolean {
    // Simplified matching - in real implementation, would compare against property data
    return true
  }

  // Learning from user feedback
  learnFromFeedback(
    userProfile: UserProfile,
    propertyId: string,
    feedback: 'like' | 'dislike' | 'contact' | 'visit'
  ): void {
    // Update user preferences based on feedback
    const feedbackWeight = {
      like: 0.1,
      dislike: -0.2,
      contact: 0.3,
      visit: 0.4
    }

    // In real implementation, would update ML model
    console.log(`Learning from ${feedback} feedback for property ${propertyId}`)
  }

  // Generate personalized insights
  generateInsights(userProfile: UserProfile): string[] {
    const insights: string[] = []

    // Price insights
    if (userProfile.behavior.viewedProperties.length > 5) {
      const avgViewedPrice = this.calculateAverageViewedPrice(userProfile)
      if (avgViewedPrice > userProfile.preferences.priceRange.max) {
        insights.push('Vous consultez souvent des biens au-dessus de votre budget. Nous vous suggérons d\'élargir votre recherche.')
      }
    }

    // Location insights
    if (userProfile.preferences.preferredCities.length === 1) {
      insights.push(`Vous semblez particulièrement intéressé par ${userProfile.preferences.preferredCities[0]}. Découvrez les quartiers voisins pour plus d'options.`)
    }

    // Timing insights
    const recentActivity = userProfile.behavior.searchHistory.filter(
      (search: any) => Date.now() - search.timestamp < 7 * 24 * 60 * 60 * 1000
    )
    if (recentActivity.length > 10) {
      insights.push('Vous êtes très actif dans votre recherche. N\'hésitez pas à nous contacter pour une aide personnalisée.')
    }

    return insights
  }

  private calculateAverageViewedPrice(userProfile: UserProfile): number {
    // Mock implementation - would calculate from actual property data
    return userProfile.preferences.priceRange.max * 0.8
  }

  // Market predictions
  async predictMarketTrends(
    city: string,
    propertyType: string
  ): Promise<{
    priceTrend: 'increasing' | 'stable' | 'decreasing'
    confidence: number
    timeframe: string
    advice: string
  }> {
    // Mock implementation - would use real ML model
    return {
      priceTrend: 'increasing',
      confidence: 0.75,
      timeframe: '6 mois',
      advice: 'Le marché est en hausse, il est conseillé d\'acheter maintenant.'
    }
  }

  // Similar properties finder
  findSimilarProperties(
    targetProperty: PropertyFeatures,
    allProperties: PropertyFeatures[],
    limit: number = 5
  ): PropertyFeatures[] {
    const similarities = allProperties
      .filter(p => p.id !== targetProperty.id)
      .map(property => ({
        property,
        similarity: this.calculateSimilarity(targetProperty, property)
      }))
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, limit)
      .map(item => item.property)

    return similarities
  }

  private calculateSimilarity(property1: PropertyFeatures, property2: PropertyFeatures): number {
    let similarity = 0

    // Type similarity
    if (property1.type === property2.type) similarity += 0.2

    // Price similarity
    const priceDiff = Math.abs(property1.price - property2.price) / Math.max(property1.price, property2.price)
    similarity += Math.max(0, 1 - priceDiff) * 0.3

    // Size similarity
    const surfaceDiff = Math.abs(property1.surface - property2.surface) / Math.max(property1.surface, property2.surface)
    similarity += Math.max(0, 1 - surfaceDiff) * 0.2

    // Location similarity
    if (property1.city === property2.city) {
      similarity += 0.2
      if (property1.district === property2.district) {
        similarity += 0.1
      }
    }

    // Amenities similarity
    const commonAmenities = property1.amenities.filter(a => property2.amenities.includes(a))
    const amenitiesSimilarity = commonAmenities.length / Math.max(property1.amenities.length, property2.amenities.length)
    similarity += amenitiesSimilarity * 0.2

    return similarity
  }
}

export type { UserProfile, PropertyFeatures, RecommendationScore }
export { AIRecommendationEngine }
export default AIRecommendationEngine
