type WebSocketMessage = {
  type: 'property_update' | 'new_message' | 'visit_request' | 'payment_status' | 'user_status' | 'heartbeat'
  data: any
  userId?: string
  timestamp?: number
}

type WebSocketEventHandler = (message: WebSocketMessage) => void

class WebSocketService {
  private ws: WebSocket | null = null
  private url: string
  private reconnectAttempts = 0
  private maxReconnectAttempts = 5
  private reconnectDelay = 1000
  private eventHandlers: Map<string, WebSocketEventHandler[]> = new Map()
  private isConnecting = false

  constructor() {
    // WebSocket URL - en production, utiliser l'URL de votre serveur WebSocket
    this.url = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:8080'
  }

  connect(userId: string) {
    if (this.isConnecting || (this.ws && this.ws.readyState === WebSocket.OPEN)) {
      return
    }

    this.isConnecting = true
    console.log('Connecting to WebSocket...')

    try {
      this.ws = new WebSocket(`${this.url}?userId=${userId}`)

      this.ws.onopen = () => {
        console.log('WebSocket connected')
        this.isConnecting = false
        this.reconnectAttempts = 0
        this.sendHeartbeat()
      }

      this.ws.onmessage = (event) => {
        try {
          const message: WebSocketMessage = JSON.parse(event.data)
          this.handleMessage(message)
        } catch (error) {
          console.error('Error parsing WebSocket message:', error)
        }
      }

      this.ws.onclose = () => {
        console.log('WebSocket disconnected')
        this.isConnecting = false
        this.attemptReconnect()
      }

      this.ws.onerror = (error) => {
        console.error('WebSocket error:', error)
        this.isConnecting = false
      }

    } catch (error) {
      console.error('Failed to create WebSocket connection:', error)
      this.isConnecting = false
      this.attemptReconnect()
    }
  }

  private attemptReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++
      console.log(`Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`)
      
      setTimeout(() => {
        this.connect('current-user') // In a real app, get current user ID
      }, this.reconnectDelay * this.reconnectAttempts)
    } else {
      console.error('Max reconnection attempts reached')
    }
  }

  private handleMessage(message: WebSocketMessage) {
    // Handle system messages
    if (message.type === 'heartbeat') {
      return
    }

    // Trigger event handlers
    const handlers = this.eventHandlers.get(message.type) || []
    handlers.forEach(handler => handler(message))

    // Log message for debugging
    console.log('WebSocket message received:', message)
  }

  private sendHeartbeat() {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.send({
        type: 'heartbeat',
        data: null
      })

      // Send heartbeat every 30 seconds
      setTimeout(() => this.sendHeartbeat(), 30000)
    }
  }

  send(message: WebSocketMessage) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      const fullMessage: WebSocketMessage = {
        ...message,
        timestamp: Date.now()
      }
      this.ws.send(JSON.stringify(fullMessage))
    } else {
      console.warn('WebSocket not connected, message not sent:', message)
    }
  }

  on(eventType: string, handler: WebSocketEventHandler) {
    if (!this.eventHandlers.has(eventType)) {
      this.eventHandlers.set(eventType, [])
    }
    this.eventHandlers.get(eventType)!.push(handler)
  }

  off(eventType: string, handler: WebSocketEventHandler) {
    const handlers = this.eventHandlers.get(eventType)
    if (handlers) {
      const index = handlers.indexOf(handler)
      if (index > -1) {
        handlers.splice(index, 1)
      }
    }
  }

  disconnect() {
    if (this.ws) {
      this.ws.close()
      this.ws = null
    }
    this.eventHandlers.clear()
  }

  isConnected(): boolean {
    return this.ws?.readyState === WebSocket.OPEN
  }
}

// Singleton instance
export const wsService = new WebSocketService()

// Mock WebSocket server for development
export class MockWebSocketServer {
  private clients: Map<string, WebSocket> = new Map()
  private messageQueue: Map<string, WebSocketMessage[]> = new Map()

  constructor() {
    // Mock server setup
    this.startMockServer()
  }

  private startMockServer() {
    // Simulate real-time events
    setInterval(() => {
      this.simulatePropertyUpdate()
    }, 30000) // Every 30 seconds

    setInterval(() => {
      this.simulateNewMessage()
    }, 45000) // Every 45 seconds
  }

  private simulatePropertyUpdate() {
    const message: WebSocketMessage = {
      type: 'property_update',
      data: {
        propertyId: '1',
        updateType: 'price_change',
        newPrice: Math.floor(Math.random() * 1000000) + 100000,
        timestamp: Date.now()
      },
      timestamp: Date.now()
    }

    this.broadcast(message)
  }

  private simulateNewMessage() {
    const message: WebSocketMessage = {
      type: 'new_message',
      data: {
        messageId: Date.now().toString(),
        senderId: 'user1',
        recipientId: 'user2',
        content: 'Nouveau message reçu',
        timestamp: Date.now()
      },
      timestamp: Date.now()
    }

    this.broadcast(message)
  }

  broadcast(message: WebSocketMessage) {
    // In a real implementation, this would send to all connected clients
    console.log('Broadcasting message:', message)
  }

  sendToUser(userId: string, message: WebSocketMessage) {
    // In a real implementation, this would send to a specific user
    console.log(`Sending message to user ${userId}:`, message)
  }
}

// Mock server instance for development
export const mockWsServer = new MockWebSocketServer()
