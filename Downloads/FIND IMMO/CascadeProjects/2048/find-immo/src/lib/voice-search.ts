// Voice Search and Commands for FIND Immo

interface VoiceCommand {
  command: string
  parameters: Record<string, any>
  action: string
  confidence: number
  timestamp: number
}

interface VoiceSearchResult {
  query: string
  filters: {
    transaction?: string
    type?: string
    city?: string
    priceRange?: { min: number; max: number }
    bedrooms?: number
    surface?: { min: number; max: number }
    amenities?: string[]
  }
  intent: 'search' | 'filter' | 'navigate' | 'action'
  confidence: number
  suggestions?: string[]
}

interface VoiceFeedback {
  type: 'success' | 'error' | 'info' | 'confirmation'
  message: string
  audioUrl?: string
  timestamp: number
}

class VoiceSearchService {
  private recognition: any = null
  private synthesis: SpeechSynthesis | null = null
  private isListening: boolean = false
  private isSupported: boolean = false
  private language: string = 'fr-FR'
  private onResultCallback?: (result: VoiceSearchResult) => void
  private onCommandCallback?: (command: VoiceCommand) => void
  private onFeedbackCallback?: (feedback: VoiceFeedback) => void

  // French property vocabulary
  private vocabulary = {
    transactions: {
      'louer': 'louer',
      'location': 'louer',
      'à louer': 'louer',
      'vendre': 'vendre',
      'vente': 'vendre',
      'à vendre': 'vendre',
      'acheter': 'vendre'
    },
    types: {
      'appartement': 'appartement',
      'appart': 'appartement',
      'studio': 'studio',
      'maison': 'maison',
      'villa': 'villa',
      'terrain': 'terrain',
      'duplex': 'duplex',
      'chambre': 'chambre',
      'pièce': 'piece'
    },
    locations: {
      'libreville': 'Libreville',
      'port-gentil': 'Port-Gentil',
      'franceville': 'Franceville',
      'oyem': 'Oyem',
      'moanda': 'Moanda',
      'lambaréné': 'Lambaréné',
      'tchibanga': 'Tchibanga',
      'koulamoutou': 'Koulamoutou',
      'makokou': 'Makokou',
      'angondjé': 'Angondjé',
      'batterie': 'Batterie',
      'owendo': 'Owendo',
      'nkembo': 'Nkembo'
    },
    amenities: {
      'climatisation': 'climatisation',
      'clim': 'climatisation',
      'air conditionné': 'climatisation',
      'parking': 'parking',
      'garage': 'garage',
      'jardin': 'jardin',
      'piscine': 'piscine',
      'balcon': 'balcon',
      'terrasse': 'terrasse',
      'ascenseur': 'ascenseur',
      'gardien': 'gardien',
      'concierge': 'gardien',
      'sécurité': 'securite',
      'caméra': 'securite',
      'alarme': 'securite'
    },
    commands: {
      'rechercher': 'search',
      'cherche': 'search',
      'trouve': 'search',
      'montre': 'navigate',
      'affiche': 'navigate',
      'navigate': 'navigate',
      'va': 'navigate',
      'filtre': 'filter',
      'filtres': 'filter',
      'trier': 'sort',
      'sauvegarder': 'save',
      'enregistre': 'save',
      'favoris': 'favorites',
      'contacte': 'contact',
      'appelle': 'contact',
      'visite': 'visit',
      'planifier': 'schedule',
      'reserve': 'schedule'
    },
    numbers: {
      'un': 1, 'une': 1,
      'deux': 2, 'deuxième': 2,
      'trois': 3, 'troisième': 3,
      'quatre': 4, 'quatrième': 4,
      'cinq': 5, 'cinquième': 5,
      'six': 6, 'sixième': 6,
      'sept': 7, 'septième': 7,
      'huit': 8, 'huitième': 8,
      'neuf': 9, 'neuvième': 9,
      'dix': 10, 'dixième': 10
    }
  }

  constructor() {
    this.initializeVoiceRecognition()
    this.initializeVoiceSynthesis()
  }

  private initializeVoiceRecognition() {
    if (typeof window !== 'undefined' && 'webkitSpeechRecognition' in window) {
      this.recognition = new (window as any).webkitSpeechRecognition()
      this.isSupported = true
      
      this.recognition.continuous = true
      this.recognition.interimResults = true
      this.recognition.lang = this.language
      this.recognition.maxAlternatives = 3

      this.recognition.onresult = (event: any) => {
        this.handleSpeechResult(event)
      }

      this.recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error)
        this.provideFeedback('error', `Erreur de reconnaissance: ${event.error}`)
      }

      this.recognition.onend = () => {
        this.isListening = false
      }

      console.log('Voice recognition initialized')
    } else {
      this.isSupported = false
      console.warn('Voice recognition not supported')
    }
  }

  private initializeVoiceSynthesis() {
    if ('speechSynthesis' in window) {
      this.synthesis = window.speechSynthesis
      console.log('Voice synthesis initialized')
    } else {
      console.warn('Voice synthesis not supported')
    }
  }

  // Start listening
  startListening(): void {
    if (!this.isSupported) {
      this.provideFeedback('error', 'La reconnaissance vocale n\'est pas supportée sur votre navigateur')
      return
    }

    if (this.isListening) return

    try {
      this.recognition.start()
      this.isListening = true
      this.provideFeedback('info', 'J\'écoute...')
    } catch (error) {
      console.error('Failed to start voice recognition:', error)
      this.provideFeedback('error', 'Impossible de démarrer la reconnaissance vocale')
    }
  }

  // Stop listening
  stopListening(): void {
    if (!this.isListening || !this.recognition) return

    try {
      this.recognition.stop()
      this.isListening = false
      this.provideFeedback('info', 'Arrêt de l\'écoute')
    } catch (error) {
      console.error('Failed to stop voice recognition:', error)
    }
  }

  // Handle speech recognition results
  private handleSpeechResult(event: any): void {
    const finalTranscript = event.results[event.results.length - 1][0].transcript.toLowerCase()
    const confidence = event.results[event.results.length - 1][0].confidence

    if (event.results[event.results.length - 1].isFinal) {
      console.log('Final transcript:', finalTranscript, 'Confidence:', confidence)

      // Process the transcript
      const result = this.processTranscript(finalTranscript, confidence)
      
      if (result.intent === 'search') {
        this.onResultCallback?.(result)
      } else if (result.intent === 'action') {
        this.processCommand(result)
      }
    }
  }

  // Process transcript to extract intent and parameters
  private processTranscript(transcript: string, confidence: number): VoiceSearchResult {
    const result: VoiceSearchResult = {
      query: transcript,
      filters: {},
      intent: 'search',
      confidence
    }

    // Extract transaction type
    for (const [spoken, normalized] of Object.entries(this.vocabulary.transactions)) {
      if (transcript.includes(spoken)) {
        result.filters.transaction = normalized
        break
      }
    }

    // Extract property type
    for (const [spoken, normalized] of Object.entries(this.vocabulary.types)) {
      if (transcript.includes(spoken)) {
        result.filters.type = normalized
        break
      }
    }

    // Extract location
    for (const [spoken, normalized] of Object.entries(this.vocabulary.locations)) {
      if (transcript.includes(spoken)) {
        result.filters.city = normalized
        break
      }
    }

    // Extract amenities
    const foundAmenities: string[] = []
    for (const [spoken, normalized] of Object.entries(this.vocabulary.amenities)) {
      if (transcript.includes(spoken)) {
        foundAmenities.push(normalized)
      }
    }
    if (foundAmenities.length > 0) {
      result.filters.amenities = foundAmenities
    }

    // Extract bedroom count
    for (const [spoken, number] of Object.entries(this.vocabulary.numbers)) {
      if (transcript.includes(spoken) && transcript.includes('chambre')) {
        result.filters.bedrooms = number
        break
      }
    }

    // Extract price range
    const priceMatch = transcript.match(/(\d+)\s*(?:fcfa|xaf|franc|francs|million|mille)/i)
    if (priceMatch) {
      let price = parseInt(priceMatch[1])
      const unit = priceMatch[2]?.toLowerCase()
      
      if (unit?.includes('million')) {
        price *= 1000000
      } else if (unit?.includes('mille')) {
        price *= 1000
      }
      
      result.filters.priceRange = { min: price * 0.8, max: price * 1.2 }
    }

    // Extract surface range
    const surfaceMatch = transcript.match(/(\d+)\s*(?:m2|mètre|mètres|carre)/i)
    if (surfaceMatch) {
      const surface = parseInt(surfaceMatch[1])
      result.filters.surface = { min: surface * 0.8, max: surface * 1.2 }
    }

    // Determine intent
    if (this.isCommand(transcript)) {
      result.intent = 'action'
    } else if (this.isFilterQuery(transcript)) {
      result.intent = 'filter'
    } else {
      result.intent = 'search'
    }

    return result
  }

  // Check if transcript is a command
  private isCommand(transcript: string): boolean {
    for (const [spoken, command] of Object.entries(this.vocabulary.commands)) {
      if (transcript.includes(spoken)) {
        return true
      }
    }
    return false
  }

  // Check if transcript is a filter query
  private isFilterQuery(transcript: string): boolean {
    const filterWords = ['avec', 'qui a', 'dispose de', 'équipé de', 'situé à', 'dans le quartier']
    return filterWords.some(word => transcript.includes(word))
  }

  // Process voice command
  private processCommand(result: VoiceSearchResult): void {
    const command: VoiceCommand = {
      command: result.query,
      parameters: result.filters,
      action: this.extractAction(result.query),
      confidence: result.confidence,
      timestamp: Date.now()
    }

    this.onCommandCallback?.(command)
    this.provideFeedback('confirmation', `Commande exécutée: ${command.action}`)
  }

  // Extract action from command
  private extractAction(transcript: string): string {
    for (const [spoken, action] of Object.entries(this.vocabulary.commands)) {
      if (transcript.includes(spoken)) {
        return action
      }
    }
    return 'unknown'
  }

  // Provide voice feedback
  speak(message: string): void {
    if (!this.synthesis) {
      console.log('TTS:', message)
      return
    }

    // Cancel any ongoing speech
    this.synthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(message)
    utterance.lang = this.language
    utterance.rate = 0.9
    utterance.pitch = 1.0
    utterance.volume = 0.8

    this.synthesis.speak(utterance)
  }

  // Provide feedback
  private provideFeedback(type: VoiceFeedback['type'], message: string): void {
    const feedback: VoiceFeedback = {
      type,
      message,
      timestamp: Date.now()
    }

    this.onFeedbackCallback?.(feedback)
    this.speak(message)
  }

  // Generate search suggestions
  generateSuggestions(transcript: string): string[] {
    const suggestions: string[] = []
    
    // Common corrections
    const corrections: Record<string, string> = {
      'appart': 'appartement',
      'chambre': 'chambres',
      'librevil': 'libreville',
      'portgentil': 'port-gentil'
    }

    for (const [incorrect, correct] of Object.entries(corrections)) {
      if (transcript.includes(incorrect)) {
        suggestions.push(`Vouliez-vous dire "${correct}"?`)
      }
    }

    // Contextual suggestions
    if (transcript.includes('pas cher')) {
      suggestions.push('Essayer de filtrer par prix croissant')
    }

    if (transcript.includes('grande')) {
      suggestions.push('Préciser la surface souhaitée en m²')
    }

    if (transcript.includes('centre ville')) {
      suggestions.push('Filtrer par quartier central')
    }

    return suggestions
  }

  // Set callbacks
  onResult(callback: (result: VoiceSearchResult) => void): void {
    this.onResultCallback = callback
  }

  onCommand(callback: (command: VoiceCommand) => void): void {
    this.onCommandCallback = callback
  }

  onFeedback(callback: (feedback: VoiceFeedback) => void): void {
    this.onFeedbackCallback = callback
  }

  // Get supported status
  isVoiceRecognitionSupported(): boolean {
    return this.isSupported
  }

  isVoiceSynthesisSupported(): boolean {
    return this.synthesis !== null
  }

  // Get current status
  getStatus(): {
    isListening: boolean
    isSupported: boolean
    language: string
  } {
    return {
      isListening: this.isListening,
      isSupported: this.isSupported,
      language: this.language
    }
  }

  // Set language
  setLanguage(language: string): void {
    this.language = language
    if (this.recognition) {
      this.recognition.lang = language
    }
  }

  // Advanced voice commands
  async executeAdvancedCommand(command: VoiceCommand): Promise<{
    success: boolean
    result?: any
    error?: string
  }> {
    try {
      switch (command.action) {
        case 'search':
          return await this.executeSearchCommand(command.parameters)
        
        case 'navigate':
          return await this.executeNavigationCommand(command.parameters)
        
        case 'filter':
          return await this.executeFilterCommand(command.parameters)
        
        case 'save':
          return await this.executeSaveCommand(command.parameters)
        
        case 'favorites':
          return await this.executeFavoritesCommand()
        
        case 'contact':
          return await this.executeContactCommand(command.parameters)
        
        case 'visit':
          return await this.executeVisitCommand(command.parameters)
        
        default:
          return { success: false, error: 'Commande inconnue' }
      }
    } catch (error) {
      console.error('Advanced command execution failed:', error)
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Erreur inconnue' 
      }
    }
  }

  private async executeSearchCommand(parameters: any): Promise<any> {
    // Execute search with voice parameters
    const searchQuery = this.buildSearchQuery(parameters)
    
    // This would integrate with your search API
    return {
      success: true,
      result: { query: searchQuery, filters: parameters }
    }
  }

  private async executeNavigationCommand(parameters: any): Promise<any> {
    // Navigate to specific page
    const targetPage = this.determineTargetPage(parameters)
    
    if (targetPage) {
      window.location.href = targetPage
      return { success: true, result: { page: targetPage } }
    }
    
    return { success: false, error: 'Page de destination non trouvée' }
  }

  private async executeFilterCommand(parameters: any): Promise<any> {
    // Apply filters to current search
    return {
      success: true,
      result: { filters: parameters, applied: true }
    }
  }

  private async executeSaveCommand(parameters: any): Promise<any> {
    // Save current search or property
    return {
      success: true,
      result: { saved: true, type: 'search' }
    }
  }

  private async executeFavoritesCommand(): Promise<any> {
    // Navigate to favorites
    window.location.href = '/favoris'
    return { success: true, result: { page: '/favoris' } }
  }

  private async executeContactCommand(parameters: any): Promise<any> {
    // Contact property owner
    return {
      success: true,
      result: { action: 'contact', propertyId: parameters.propertyId }
    }
  }

  private async executeVisitCommand(parameters: any): Promise<any> {
    // Schedule property visit
    return {
      success: true,
      result: { action: 'schedule_visit', propertyId: parameters.propertyId }
    }
  }

  private buildSearchQuery(parameters: any): string {
    const parts: string[] = []
    
    if (parameters.type) parts.push(parameters.type)
    if (parameters.transaction) parts.push(parameters.transaction)
    if (parameters.city) parts.push(`à ${parameters.city}`)
    if (parameters.bedrooms) parts.push(`${parameters.bedrooms} chambres`)
    if (parameters.priceRange) {
      parts.push(`entre ${parameters.priceRange.min} et ${parameters.priceRange.max} FCFA`)
    }
    
    return parts.join(' ')
  }

  private determineTargetPage(parameters: any): string | null {
    if (parameters.page) return parameters.page
    if (parameters.destination) return parameters.destination
    
    // Determine based on context
    if (parameters.favorites) return '/favoris'
    if (parameters.search) return '/recherche'
    if (parameters.profile) return '/dashboard'
    
    return null
  }

  // Training mode for better recognition
  startTrainingMode(): void {
    this.provideFeedback('info', 'Mode d\'entraînement activé. Dites les commandes suivantes:')
    
    const trainingCommands = [
      'Rechercher appartement à Libreville',
      'Montre mes favoris',
      'Filtrer par prix',
      'Contacte le propriétaire',
      'Planifier une visite'
    ]
    
    trainingCommands.forEach((command, index) => {
      setTimeout(() => {
        this.provideFeedback('info', `${index + 1}. ${command}`)
      }, (index + 1) * 3000)
    })
  }

  // Voice shortcut creator
  createVoiceShortcut(name: string, command: string, parameters?: any): void {
    const shortcut = {
      name,
      command,
      parameters,
      createdAt: Date.now()
    }
    
    // Save to localStorage
    const shortcuts = JSON.parse(localStorage.getItem('voiceShortcuts') || '[]')
    shortcuts.push(shortcut)
    localStorage.setItem('voiceShortcuts', JSON.stringify(shortcuts))
    
    this.provideFeedback('success', `Raccourci vocal "${name}" créé`)
  }

  // Get all voice shortcuts
  getVoiceShortcuts(): Array<{ name: string; command: string; parameters?: any }> {
    return JSON.parse(localStorage.getItem('voiceShortcuts') || '[]')
  }

  // Execute voice shortcut
  async executeVoiceShortcut(name: string): Promise<any> {
    const shortcuts = this.getVoiceShortcuts()
    const shortcut = shortcuts.find(s => s.name.toLowerCase() === name.toLowerCase())
    
    if (shortcut) {
      const command: VoiceCommand = {
        command: shortcut.command,
        parameters: shortcut.parameters || {},
        action: this.extractAction(shortcut.command),
        confidence: 1.0,
        timestamp: Date.now()
      }
      
      return await this.executeAdvancedCommand(command)
    }
    
    return { success: false, error: 'Raccourci non trouvé' }
  }
}

export type { VoiceCommand, VoiceSearchResult, VoiceFeedback }
export { VoiceSearchService }
export default VoiceSearchService
