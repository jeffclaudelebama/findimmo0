'use client'

import { useState, useEffect } from 'react'
import { useCurrentUser } from '@/hooks'

interface Notification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message: string
  duration?: number
  action?: {
    label: string
    onClick: () => void
  }
  createdAt: Date
}

export function NotificationSystem() {
  const { user } = useCurrentUser()
  const [notifications, setNotifications] = useState<Notification[]>([])

  // Mock notifications generation
  useEffect(() => {
    if (!user) return

    const mockNotifications: Notification[] = [
      {
        id: '1',
        type: 'success',
        title: 'Nouvelle visite confirmée',
        message: 'Marie Ondo a confirmé sa visite pour votre appartement F4',
        duration: 5000,
        action: {
          label: 'Voir détails',
          onClick: () => console.log('View visit details')
        },
        createdAt: new Date()
      },
      {
        id: '2',
        type: 'info',
        title: 'Nouveau message',
        message: 'Jean Mba vous a envoyé un message concernant votre villa',
        duration: 4000,
        action: {
          label: 'Répondre',
          onClick: () => console.log('Reply to message')
        },
        createdAt: new Date()
      },
      {
        id: '3',
        type: 'warning',
        title: 'Annonce expirée',
        message: 'Votre annonce de terrain à Ntoum expire dans 3 jours',
        duration: 6000,
        action: {
          label: 'Renouveler',
          onClick: () => console.log('Renew property')
        },
        createdAt: new Date()
      }
    ]

    // Simulate receiving notifications after delay
    const timer = setTimeout(() => {
      setNotifications(mockNotifications.slice(0, 1))
    }, 3000)

    return () => clearTimeout(timer)
  }, [user])

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return 'check_circle'
      case 'error':
        return 'error'
      case 'warning':
        return 'warning'
      case 'info':
        return 'info'
      default:
        return 'notifications'
    }
  }

  const getNotificationColor = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return 'bg-success text-white'
      case 'error':
        return 'bg-danger text-white'
      case 'warning':
        return 'bg-warning text-white'
      case 'info':
        return 'bg-primary text-white'
      default:
        return 'bg-surface text-text'
    }
  }

  return (
    <div className="fixed top-20 right-4 z-50 space-y-2 max-w-sm">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`rounded-lg shadow-lg p-4 min-w-[300px] ${getNotificationColor(notification.type)} transform transition-all duration-300 animate-slide-up`}
        >
          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-xl">
              {getNotificationIcon(notification.type)}
            </span>
            <div className="flex-1">
              <h4 className="font-bold text-sm mb-1">{notification.title}</h4>
              <p className="text-sm opacity-90 mb-2">{notification.message}</p>
              {notification.action && (
                <button
                  onClick={notification.action.onClick}
                  className="text-xs font-medium underline opacity-90 hover:opacity-100 transition-opacity"
                >
                  {notification.action.label}
                </button>
              )}
            </div>
            <button
              onClick={() => removeNotification(notification.id)}
              className="opacity-70 hover:opacity-100 transition-opacity"
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

// Hook for adding notifications programmatically
export function useNotification() {
  const [notifications, setNotifications] = useState<Notification[]>([])

  const addNotification = (notification: Omit<Notification, 'id' | 'createdAt'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      createdAt: new Date()
    }

    setNotifications(prev => [...prev, newNotification])

    // Auto-remove after duration
    if (notification.duration) {
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== newNotification.id))
      }, notification.duration)
    }
  }

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  const clearAll = () => {
    setNotifications([])
  }

  return {
    notifications,
    addNotification,
    removeNotification,
    clearAll
  }
}
