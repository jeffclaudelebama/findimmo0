// Smart Home Integration for FIND Immo

interface SmartDevice {
  id: string
  name: string
  type: 'light' | 'thermostat' | 'security_camera' | 'door_lock' | 'smart_plug' | 'sensor' | 'garage_door' | 'irrigation' | 'appliance'
  brand: string
  model: string
  capabilities: string[]
  status: 'online' | 'offline' | 'error'
  location: { room: string; position?: { x: number; y: number; z: number } }
  lastSeen: number
  batteryLevel?: number
  firmware: string
  isConnected: boolean
}

interface SmartScene {
  id: string
  name: string
  devices: string[]
  triggers: Array<{
    type: 'time' | 'device_state' | 'sensor_value' | 'geofence' | 'weather'
    conditions: any
    actions: Array<{
      deviceId: string
      action: string
      parameters: any
    }>
  }>
  isActive: boolean
  createdAt: number
  lastTriggered?: number
}

interface SmartHomeAnalytics {
  deviceId: string
  energyUsage: {
    daily: number
    weekly: number
    monthly: number
  }
  usagePatterns: Array<{
    time: string
    action: string
    frequency: number
  }>
  costAnalysis: {
    dailyCost: number
    monthlyCost: number
    yearlyCost: number
    currency: string
  }
  efficiency: {
    current: number
    optimal: number
    recommendations: string[]
  }
}

interface PropertySmartFeatures {
  propertyId: string
  smartDevices: SmartDevice[]
  scenes: SmartScene[]
  automation: {
    enabled: boolean
    schedules: Array<{
      id: string
      name: string
      deviceId: string
      action: string
      time: string
      days: string[]
    }>
    energyOptimization: boolean
    securityIntegration: boolean
    climateControl: boolean
  }
  energyData: {
    consumption: Array<{
      timestamp: number
      deviceId: string
      value: number
      unit: string
    }>
    generation?: Array<{
      timestamp: number
      source: string
      value: number
      unit: string
    }>
    costs: Array<{
      timestamp: number
      amount: number
      currency: string
      period: string
    }>
  }
}

class SmartHomeService {
  private devices: Map<string, SmartDevice> = new Map()
  private scenes: Map<string, SmartScene> = new Map()
  private analytics: Map<string, SmartHomeAnalytics> = new Map()
  private isConnected: boolean = false
  private apiEndpoint: string = ''
  private apiKey: string = ''

  constructor() {
    this.apiEndpoint = process.env.NEXT_PUBLIC_SMART_HOME_API || 'https://api.smarthome.ga/v1'
    this.apiKey = process.env.NEXT_PUBLIC_SMART_HOME_API_KEY || ''
  }

  // Initialize smart home connection
  async initialize(propertyId: string): Promise<{
    success: boolean
    devices: SmartDevice[]
    error?: string
  }> {
    try {
      // Connect to smart home hub
      const connection = await this.connectToHub()
      if (!connection.success) {
        return { success: false, error: connection.error }
      }

      // Discover devices
      const discoveredDevices = await this.discoverDevices()
      
      // Load existing scenes and automation
      await this.loadConfiguration(propertyId)

      this.isConnected = true
      return { success: true, devices: discoveredDevices }
    } catch (error) {
      console.error('Smart home initialization failed:', error)
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      }
    }
  }

  // Connect to smart home hub
  private async connectToHub(): Promise<{ success: boolean; error?: string }> {
    try {
      const response = await fetch(`${this.apiEndpoint}/hub/connect`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          protocol: 'websocket',
          timeout: 10000
        })
      })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }

      const result = await response.json()
      return { success: result.success, error: result.error }
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Connection failed' 
      }
    }
  }

  // Discover smart devices
  private async discoverDevices(): Promise<SmartDevice[]> {
    try {
      const response = await fetch(`${this.apiEndpoint}/devices/discover`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`
        }
      })

      if (!response.ok) {
        throw new Error(`Failed to discover devices: ${response.statusText}`)
      }

      const devices: SmartDevice[] = await response.json()
      
      // Store devices
      devices.forEach(device => {
        this.devices.set(device.id, device)
      })

      return devices
    } catch (error) {
      console.error('Device discovery failed:', error)
      return []
    }
  }

  // Control device
  async controlDevice(
    deviceId: string, 
    action: string, 
    parameters: any = {}
  ): Promise<{ success: boolean; result?: any; error?: string }> {
    const device = this.devices.get(deviceId)
    if (!device) {
      return { success: false, error: 'Device not found', devices: [] as SmartDevice[] }
    }

    if (!device.isConnected) {
      return { success: false, error: 'Device is offline', devices: [] as SmartDevice[] }
    }

    try {
      const response = await fetch(`${this.apiEndpoint}/devices/${deviceId}/control`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          action,
          parameters,
          timestamp: Date.now()
        })
      })

      if (!response.ok) {
        throw new Error(`Device control failed: ${response.statusText}`)
      }

      const result = await response.json()
      
      // Update device status
      if (result.success) {
        const updatedDevice = { ...device, lastSeen: Date.now() }
        this.devices.set(deviceId, updatedDevice)
      }

      return result
    } catch (error) {
      console.error('Device control failed:', error)
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Control failed' 
      }
    }
  }

  // Get device status
  async getDeviceStatus(deviceId: string): Promise<SmartDevice | null> {
    try {
      const response = await fetch(`${this.apiEndpoint}/devices/${deviceId}/status`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`
        }
      })

      if (!response.ok) {
        throw new Error(`Failed to get device status: ${response.statusText}`)
      }

      const status = await response.json()
      const device = this.devices.get(deviceId)
      
      if (device && status.success) {
        const updatedDevice = { ...device, ...status.data }
        this.devices.set(deviceId, updatedDevice)
        return updatedDevice
      }

      return null
    } catch (error) {
      console.error('Failed to get device status:', error)
      return null
    }
  }

  // Create scene
  async createScene(scene: Omit<SmartScene, 'id' | 'createdAt'>): Promise<SmartScene> {
    const newScene: SmartScene = {
      id: `scene_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name: scene.name,
      devices: scene.devices,
      triggers: scene.triggers,
      isActive: true,
      createdAt: Date.now()
    }

    this.scenes.set(newScene.id, newScene)

    // Save to backend
    try {
      const response = await fetch(`${this.apiEndpoint}/scenes`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newScene)
      })

      if (!response.ok) {
        throw new Error(`Failed to create scene: ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Scene creation failed:', error)
      throw error
    }
  }

  // Execute scene
  async executeScene(sceneId: string): Promise<{ success: boolean; error?: string }> {
    const scene = this.scenes.get(sceneId)
    if (!scene) {
      return { success: false, error: 'Scene not found' }
    }

    try {
      // Execute all actions in the scene
      const promises = scene.triggers.map(async (trigger) => {
        return Promise.all(
          trigger.actions.map(action =>
            this.controlDevice(action.deviceId, action.action, action.parameters)
          )
        )
      })

      await Promise.all(promises)

      // Update scene last triggered time
      const updatedScene = { ...scene, lastTriggered: Date.now() }
      this.scenes.set(sceneId, updatedScene)

      return { success: true }
    } catch (error) {
      console.error('Scene execution failed:', error)
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Scene execution failed' 
      }
    }
  }

  // Get energy analytics
  async getEnergyAnalytics(deviceId?: string, period: 'daily' | 'weekly' | 'monthly' = 'daily'): Promise<SmartHomeAnalytics[]> {
    try {
      const url = deviceId 
        ? `${this.apiEndpoint}/analytics/energy/${deviceId}?period=${period}`
        : `${this.apiEndpoint}/analytics/energy?period=${period}`

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`
        }
      })

      if (!response.ok) {
        throw new Error(`Failed to get energy analytics: ${response.statusText}`)
      }

      const analyticsData = await response.json()
      
      // Store analytics
      if (Array.isArray(analyticsData)) {
        analyticsData.forEach((data: SmartHomeAnalytics) => {
          this.analytics.set(data.deviceId, data)
        })
      }

      return analyticsData
    } catch (error) {
      console.error('Energy analytics failed:', error)
      return []
    }
  }

  // Generate energy optimization recommendations
  generateEnergyOptimizationRecommendations(deviceId: string): string[] {
    const analytics = this.analytics.get(deviceId)
    if (!analytics) {
      return []
    }

    const recommendations: string[] = []

    // Usage pattern analysis
    const highUsageHours = analytics.usagePatterns
      .filter(pattern => pattern.frequency > 5 && pattern.action.includes('on'))
      .map(pattern => pattern.time)

    if (highUsageHours.length > 0) {
      recommendations.push(`Considérez programmer l'extinction automatique pendant les heures de pointe: ${highUsageHours.join(', ')}`)
    }

    // Efficiency recommendations
    if (analytics.efficiency.current < analytics.efficiency.optimal * 0.8) {
      recommendations.push('Ce dispositif semble moins efficace que la normale. Vérifiez les paramètres ou envisagez un remplacement.')
    }

    // Cost optimization
    if (analytics.costAnalysis.monthlyCost > 50000) { // 50,000 FCFA/month
      recommendations.push('Votre consommation mensuelle est élevée. Activez le mode éco pour réduire les coûts.')
    }

    return recommendations
  }

  // Security monitoring
  async setupSecurityMonitoring(propertyId: string): Promise<{
    success: boolean
    cameras: SmartDevice[]
    sensors: SmartDevice[]
    error?: string
  }> {
    try {
      // Get security devices
      const securityDevices = Array.from(this.devices.values())
        .filter(device => device.type === 'security_camera' || device.type === 'sensor' || device.type === 'door_lock')

      // Setup monitoring rules
      const monitoringRules = {
        motionDetection: true,
        doorOpenAlerts: true,
        windowBreakAlerts: true,
        smokeDetection: true,
        waterLeakDetection: true,
        temperatureAlerts: { min: 15, max: 35 } // Celsius
      }

      const response = await fetch(`${this.apiEndpoint}/security/setup`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          propertyId,
          devices: securityDevices.map(d => d.id),
          rules: monitoringRules
        })
      })

      if (!response.ok) {
        throw new Error(`Security setup failed: ${response.statusText}`)
      }

      const result = await response.json()
      
      return {
        success: result.success,
        cameras: securityDevices.filter(d => d.type === 'security_camera'),
        sensors: securityDevices.filter(d => d.type === 'sensor'),
        error: result.error
      }
    } catch (error) {
      console.error('Security setup failed:', error)
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Security setup failed' 
      }
    }
  }

  // Climate control automation
  async setupClimateControl(propertyId: string, preferences: {
    comfortTemperature: number
    awayTemperature: number
    schedule: Array<{ time: string; temperature: number; days: string[] }>
    humidityControl: boolean
    energySavingMode: boolean
  }): Promise<{ success: boolean; error?: string }> {
    try {
      // Get climate devices
      const climateDevices = Array.from(this.devices.values())
        .filter(device => device.type === 'thermostat' || device.type === 'smart_plug')

      const automationConfig = {
        propertyId,
        devices: climateDevices.map(d => d.id),
        preferences,
        geoFencing: {
          enabled: true,
          homeRadius: 100, // meters
          workRadius: 500 // meters
        },
        weatherIntegration: {
          enabled: true,
          location: 'Libreville'
        }
      }

      const response = await fetch(`${this.apiEndpoint}/climate/setup`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(automationConfig)
      })

      if (!response.ok) {
        throw new Error(`Climate setup failed: ${response.statusText}`)
      }

      const result = await response.json()
      return result
    } catch (error) {
      console.error('Climate setup failed:', error)
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Climate setup failed' 
      }
    }
  }

  // Get property smart features
  async getPropertySmartFeatures(propertyId: string): Promise<PropertySmartFeatures> {
    try {
      const response = await fetch(`${this.apiEndpoint}/properties/${propertyId}/smart-features`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`
        }
      })

      if (!response.ok) {
        throw new Error(`Failed to get smart features: ${response.statusText}`)
      }

      const features: PropertySmartFeatures = await response.json()
      
      // Update local cache
      features.smartDevices.forEach(device => {
        this.devices.set(device.id, device)
      })
      
      features.scenes.forEach(scene => {
        this.scenes.set(scene.id, scene)
      })

      return features
    } catch (error) {
      console.error('Failed to get smart features:', error)
      // Return empty features
      return {
        propertyId,
        smartDevices: [],
        scenes: [],
        automation: {
          enabled: false,
          schedules: [],
          energyOptimization: false,
          securityIntegration: false,
          climateControl: false
        },
        energyData: {
          consumption: [],
          costs: []
        }
      }
    }
  }

  // Voice control integration
  async executeVoiceCommand(command: string, deviceId?: string): Promise<{
    success: boolean
    result?: any
    error?: string
  }> {
    try {
      // Parse voice command
      const parsedCommand = this.parseVoiceCommand(command)
      
      if (!parsedCommand) {
        return { success: false, error: 'Commande non reconnue' }
      }

      // Execute command
      if (deviceId) {
        return await this.controlDevice(deviceId, parsedCommand.action, parsedCommand.parameters)
      } else {
        // Find device by name/type
        const targetDevice = Array.from(this.devices.values())
          .find(device => 
            device.name.toLowerCase().includes(parsedCommand.target.toLowerCase()) ||
            device.type === parsedCommand.target
          )

        if (targetDevice) {
          return await this.controlDevice(targetDevice.id, parsedCommand.action, parsedCommand.parameters)
        } else {
          return { success: false, error: 'Appareil non trouvé' }
        }
      }
    } catch (error) {
      console.error('Voice command execution failed:', error)
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Voice command failed' 
      }
    }
  }

  // Parse voice command
  private parseVoiceCommand(command: string): { action: string; target: string; parameters: any } | null {
    const lowerCommand = command.toLowerCase()

    // Light commands
    if (lowerCommand.includes('allume') || lowerCommand.includes('allume')) {
      const target = this.extractTarget(lowerCommand, ['lumière', 'lampe', 'light'])
      return { action: 'turn_on', target, parameters: {} }
    }

    if (lowerCommand.includes('éteins') || lowerCommand.includes('eteins')) {
      const target = this.extractTarget(lowerCommand, ['lumière', 'lampe', 'light'])
      return { action: 'turn_off', target, parameters: {} }
    }

    // Temperature commands
    if (lowerCommand.includes('température') || lowerCommand.includes('temperature')) {
      const match = lowerCommand.match(/(\d+)\s*degré?s?/)
      if (match) {
        const temperature = parseInt(match[1])
        const target = this.extractTarget(lowerCommand, ['thermostat', 'climatisation', 'chauffage'])
        return { action: 'set_temperature', target, parameters: { temperature } }
      }
    }

    // Security commands
    if (lowerCommand.includes('sécurité') || lowerCommand.includes('securite')) {
      if (lowerCommand.includes('active')) {
        return { action: 'arm', target: 'security', parameters: {} }
      } else if (lowerCommand.includes('désactive')) {
        return { action: 'disarm', target: 'security', parameters: {} }
      }
    }

    return null
  }

  // Extract target from command
  private extractTarget(command: string, keywords: string[]): string {
    for (const keyword of keywords) {
      if (command.includes(keyword)) {
        return keyword
      }
    }
    return ''
  }

  // Get all devices
  getAllDevices(): SmartDevice[] {
    return Array.from(this.devices.values())
  }

  // Get devices by type
  getDevicesByType(type: SmartDevice['type']): SmartDevice[] {
    return Array.from(this.devices.values()).filter(device => device.type === type)
  }

  // Get all scenes
  getAllScenes(): SmartScene[] {
    return Array.from(this.scenes.values())
  }

  // Disconnect from smart home
  async disconnect(): Promise<void> {
    try {
      await fetch(`${this.apiEndpoint}/hub/disconnect`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`
        }
      })

      this.isConnected = false
      this.devices.clear()
      this.scenes.clear()
      this.analytics.clear()
    } catch (error) {
      console.error('Disconnect failed:', error)
    }
  }

  // Get connection status
  getConnectionStatus(): {
    isConnected: boolean
    deviceCount: number
    sceneCount: number
    lastSync: number
  } {
    return {
      isConnected: this.isConnected,
      deviceCount: this.devices.size,
      sceneCount: this.scenes.size,
      lastSync: Date.now()
    }
  }
}

export type { 
  SmartDevice, 
  SmartScene, 
  SmartHomeAnalytics, 
  PropertySmartFeatures 
}
export { SmartHomeService }
export default SmartHomeService
