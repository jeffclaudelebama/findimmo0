'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useCurrentUser } from '@/hooks'
import { formatDate } from '@/lib/utils'
import { mockProperties } from '@/lib/data'

// Mock messages data
const mockMessages = [
  {
    id: '1',
    sender: { id: 'locataire1', name: 'Marie Ondo', role: 'LOCATAIRE' },
    recipient: { id: 'bailleur1', name: 'Jean-Marc Biyogo', role: 'BAILLEUR' },
    property: mockProperties[0],
    lastMessage: 'Bonjour, je suis très intéressé par votre appartement. Serait-il possible de le visiter cette semaine ?',
    timestamp: '2024-01-20T14:30:00Z',
    unread: true,
    unreadCount: 2
  },
  {
    id: '2',
    sender: { id: 'bailleur1', name: 'Jean-Marc Biyogo', role: 'BAILLEUR' },
    recipient: { id: 'locataire1', name: 'Marie Ondo', role: 'LOCATAIRE' },
    property: mockProperties[0],
    lastMessage: 'Bonjour Marie, bien sûr ! Je suis disponible jeudi après-midi ou vendredi matin. Quelle heure vous convient ?',
    timestamp: '2024-01-20T15:45:00Z',
    unread: false,
    unreadCount: 0
  },
  {
    id: '3',
    sender: { id: 'locataire2', name: 'Jean Mba', role: 'LOCATAIRE' },
    recipient: { id: 'bailleur1', name: 'Jean-Marc Biyogo', role: 'BAILLEUR' },
    property: mockProperties[1],
    lastMessage: 'Bonjour, est-ce que le terrain est déjà viabilisé ?',
    timestamp: '2024-01-19T10:20:00Z',
    unread: true,
    unreadCount: 1
  }
]

export default function MessagesPage() {
  const { user, isAuthenticated } = useCurrentUser()
  const [selectedMessage, setSelectedMessage] = useState<string | null>(null)
  const [newMessage, setNewMessage] = useState('')

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text mb-4">Connectez-vous pour accéder à vos messages</h1>
          <Link href="/auth/login" className="btn-primary">
            Se connecter
          </Link>
        </div>
      </div>
    )
  }

  // Filter messages for current user
  const userMessages = mockMessages.filter(
    msg => msg.sender.id === user.id || msg.recipient.id === user.id
  )

  const selectedConversation = mockMessages.find(msg => msg.id === selectedMessage)
  const conversationMessages = selectedConversation ? [selectedConversation] : []

  const sendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return
    
    // Mock send message
    console.log('Sending message:', newMessage)
    setNewMessage('')
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">arrow_back</span>
              <h1 className="text-xl font-bold text-primary font-display">Messages</h1>
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-primary/10 rounded-full transition-colors">
              <span className="material-symbols-outlined text-primary">search</span>
            </button>
            <Link href="/profil" className="flex items-center gap-2 p-1 pr-3 hover:bg-primary/10 rounded-full transition-colors border border-border">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden">
                <span className="material-symbols-outlined text-primary text-sm">person</span>
              </div>
              <span className="text-sm font-semibold hidden sm:inline">{user.prenom}</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 h-[calc(100vh-80px)]">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
          {/* Messages List */}
          <div className="lg:col-span-1 bg-surface rounded-xl border border-border overflow-hidden">
            <div className="p-4 border-b border-border">
              <h2 className="font-bold text-lg text-text">Conversations</h2>
              <p className="text-sm text-text-muted">{userMessages.length} conversations</p>
            </div>
            
            <div className="overflow-y-auto h-[calc(100%-80px)]">
              {userMessages.map((message) => (
                <div
                  key={message.id}
                  onClick={() => setSelectedMessage(message.id)}
                  className={`p-4 border-b border-border cursor-pointer hover:bg-background transition-colors ${
                    selectedMessage === message.id ? 'bg-primary/5 border-l-4 border-l-primary' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <span className="material-symbols-outlined text-primary text-sm">person</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-medium text-text truncate">
                          {message.sender.id === user.id ? message.recipient.name : message.sender.name}
                        </h3>
                        <span className="text-xs text-text-muted">
                          {formatDate(message.timestamp)}
                        </span>
                      </div>
                      <p className="text-sm text-text-muted mb-1">
                        {message.property.titre}
                      </p>
                      <p className="text-sm text-text line-clamp-2">
                        {message.lastMessage}
                      </p>
                      {message.unreadCount > 0 && (
                        <span className="inline-block mt-2 bg-primary text-white text-xs px-2 py-1 rounded-full">
                          {message.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Conversation */}
          <div className="lg:col-span-2 bg-surface rounded-xl border border-border overflow-hidden flex flex-col">
            {selectedConversation ? (
              <>
                {/* Conversation Header */}
                <div className="p-4 border-b border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary text-sm">person</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-text">
                        {selectedConversation.sender.id === user.id 
                          ? selectedConversation.recipient.name 
                          : selectedConversation.sender.name}
                      </h3>
                      <p className="text-sm text-text-muted">
                        {selectedConversation.property.titre}
                      </p>
                    </div>
                    <Link 
                      href={`/bien/${selectedConversation.property.id}`}
                      className="btn-secondary text-sm"
                    >
                      Voir l'annonce
                    </Link>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 p-4 overflow-y-auto">
                  <div className="space-y-4">
                    {conversationMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.sender.id === user.id ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[70%] p-3 rounded-lg ${
                            msg.sender.id === user.id
                              ? 'bg-primary text-surface'
                              : 'bg-background text-text'
                          }`}
                        >
                          <p className="text-sm">{msg.lastMessage}</p>
                          <p className={`text-xs mt-1 ${
                            msg.sender.id === user.id ? 'text-surface/70' : 'text-text-muted'
                          }`}>
                            {formatDate(msg.timestamp)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Message Input */}
                <div className="p-4 border-t border-border">
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                      placeholder="Tapez votre message..."
                      className="flex-1 input"
                    />
                    <button
                      onClick={sendMessage}
                      disabled={!newMessage.trim()}
                      className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span className="material-symbols-outlined">send</span>
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="material-symbols-outlined text-primary text-3xl">chat</span>
                  </div>
                  <h3 className="text-xl font-bold text-text mb-2">Sélectionnez une conversation</h3>
                  <p className="text-text-muted">
                    Choisissez une conversation dans la liste pour commencer à discuter
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
