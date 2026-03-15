'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react'

interface VirtualTourPoint {
  id: string
  x: number
  y: number
  z: number
  rotation: { x: number; y: number; z: number }
  image: string
  title: string
  description: string
  hotspots: Array<{
    id: string
    x: number
    y: number
    targetPoint: string
    icon: string
    title: string
  }>
}

interface VirtualTourProps {
  propertyId: string
  tourPoints: VirtualTourPoint[]
  autoPlay?: boolean
  showControls?: boolean
  className?: string
}

// Simple Button component
const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'md',
  disabled = false,
  className = ''
}: {
  children: React.ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary'
  size?: 'sm' | 'md'
  disabled?: boolean
  className?: string
}) => {
  const baseClasses = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2'
  const variantClasses = {
    primary: 'bg-primary text-white hover:bg-primary/90 focus:ring-primary',
    secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-500'
  }
  const sizeClasses = {
    sm: 'px-3 py-1 text-sm',
    md: 'px-4 py-2'
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {children}
    </button>
  )
}

export default function VirtualTour({
  propertyId,
  tourPoints,
  autoPlay = false,
  showControls = true,
  className = ''
}: VirtualTourProps) {
  const [currentPointIndex, setCurrentPointIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [viewMode, setViewMode] = useState<'360' | 'vr'>('360')
  const [zoom, setZoom] = useState(1)
  const [rotation, setRotation] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [showInfo, setShowInfo] = useState(false)
  const [selectedHotspot, setSelectedHotspot] = useState<string | null>(null)

  const containerRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const currentPoint = tourPoints[currentPointIndex]

  // Initialize 360 viewer
  useEffect(() => {
    if (!currentPoint || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const img = new Image()
    img.crossOrigin = 'anonymous'
    
    img.onload = () => {
      canvas.width = img.width
      canvas.height = img.height
      
      // Apply transformations
      ctx.save()
      ctx.translate(canvas.width / 2, canvas.height / 2)
      ctx.scale(zoom, zoom)
      ctx.rotate((rotation.y * Math.PI) / 180)
      ctx.translate(-canvas.width / 2, -canvas.height / 2)
      
      ctx.drawImage(img, 0, 0)
      ctx.restore()
      
      // Draw hotspots
      drawHotspots(ctx)
      
      setIsLoading(false)
    }

    img.onerror = () => {
      console.error('Failed to load 360 image')
      setIsLoading(false)
    }

    img.src = currentPoint.image
  }, [currentPoint, zoom, rotation])

  // Auto-play functionality
  useEffect(() => {
    if (!autoPlay || !isPlaying) return

    const interval = setInterval(() => {
      setRotation(prev => ({ ...prev, y: prev.y + 1 }))
    }, 50)

    return () => clearInterval(interval)
  }, [autoPlay, isPlaying])

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowLeft':
          setRotation(prev => ({ ...prev, y: prev.y - 5 }))
          break
        case 'ArrowRight':
          setRotation(prev => ({ ...prev, y: prev.y + 5 }))
          break
        case 'ArrowUp':
          setRotation(prev => ({ ...prev, x: Math.max(prev.x - 5, -90) }))
          break
        case 'ArrowDown':
          setRotation(prev => ({ ...prev, x: Math.min(prev.x + 5, 90) }))
          break
        case '+':
        case '=':
          setZoom(prev => Math.min(prev + 0.1, 3))
          break
        case '-':
        case '_':
          setZoom(prev => Math.max(prev - 0.1, 0.5))
          break
        case ' ':
          e.preventDefault()
          setIsPlaying(prev => !prev)
          break
        case 'f':
          e.preventDefault()
          toggleFullscreen()
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const drawHotspots = (ctx: CanvasRenderingContext2D) => {
    if (!currentPoint) return

    currentPoint.hotspots.forEach(hotspot => {
      const x = (hotspot.x / 100) * ctx.canvas.width
      const y = (hotspot.y / 100) * ctx.canvas.height

      // Draw hotspot circle
      ctx.beginPath()
      ctx.arc(x, y, 20, 0, 2 * Math.PI)
      ctx.fillStyle = selectedHotspot === hotspot.id ? 'rgba(59, 130, 246, 0.8)' : 'rgba(59, 130, 246, 0.6)'
      ctx.fill()
      ctx.strokeStyle = 'white'
      ctx.lineWidth = 2
      ctx.stroke()

      // Draw icon
      ctx.font = '16px Arial'
      ctx.fillStyle = 'white'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(hotspot.icon, x, y)

      // Draw title if selected
      if (selectedHotspot === hotspot.id) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)'
        ctx.fillRect(x - 60, y + 25, 120, 30)
        ctx.fillStyle = 'white'
        ctx.font = '12px Arial'
        ctx.fillText(hotspot.title, x, y + 40)
      }
    })
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setDragStart({ x: e.clientX, y: e.clientY })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return

    const deltaX = e.clientX - dragStart.x
    const deltaY = e.clientY - dragStart.y

    setRotation(prev => ({
      x: Math.max(-90, Math.min(90, prev.x + deltaY * 0.5)),
      y: prev.y + deltaX * 0.5
    }))

    setDragStart({ x: e.clientX, y: e.clientY })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    const delta = e.deltaY > 0 ? -0.1 : 0.1
    setZoom(prev => Math.max(0.5, Math.min(3, prev + delta)))
  }

  const handleCanvasClick = (e: React.MouseEvent) => {
    if (!canvasRef.current || !currentPoint) return

    const rect = canvasRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100

    // Check if click is on hotspot
    const clickedHotspot = currentPoint.hotspots.find(hotspot => {
      const distance = Math.sqrt(
        Math.pow(x - hotspot.x, 2) + Math.pow(y - hotspot.y, 2)
      )
      return distance < 5
    })

    if (clickedHotspot) {
      handleHotspotClick(clickedHotspot)
    }
  }

  const handleHotspotClick = (hotspot: any) => {
    setSelectedHotspot(hotspot.id)
    
    // Navigate to target point
    const targetIndex = tourPoints.findIndex(point => point.id === hotspot.targetPoint)
    if (targetIndex !== -1) {
      setCurrentPointIndex(targetIndex)
    }
  }

  const navigateToPoint = (index: number) => {
    setCurrentPointIndex(index)
    setRotation({ x: 0, y: 0 })
    setZoom(1)
  }

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const resetView = () => {
    setRotation({ x: 0, y: 0 })
    setZoom(1)
    setIsPlaying(false)
  }

  const toggleViewMode = () => {
    setViewMode(prev => prev === '360' ? 'vr' : '360')
  }

  const exportTour = () => {
    // Export tour data as JSON
    const tourData = {
      propertyId,
      tourPoints,
      metadata: {
        createdAt: new Date().toISOString(),
        version: '1.0'
      }
    }
    
    const blob = new Blob([JSON.stringify(tourData, null, 2)], {
      type: 'application/json'
    })
    
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `virtual-tour-${propertyId}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  if (!currentPoint) {
    return (
      <div className={`flex items-center justify-center h-96 bg-gray-100 ${className}`}>
        <p className="text-gray-500">Aucune visite virtuelle disponible</p>
      </div>
    )
  }

  return (
    <div className={`relative bg-black rounded-lg overflow-hidden ${className}`} ref={containerRef}>
      {/* Loading indicator */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 z-20">
          <div className="text-white text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
            <p>Chargement de la visite virtuelle...</p>
          </div>
        </div>
      )}

      {/* 360 Canvas */}
      <canvas
        ref={canvasRef}
        className={`w-full h-full cursor-move ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        onClick={handleCanvasClick}
        style={{ maxHeight: '600px' }}
      />

      {/* Controls */}
      {showControls && (
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10">
          {/* Navigation controls */}
          <div className="flex items-center space-x-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigateToPoint(Math.max(0, currentPointIndex - 1))}
              disabled={currentPointIndex === 0}
            >
              <span className="material-symbols-outlined">chevron_left</span>
            </Button>
            
            <div className="bg-black bg-opacity-50 text-white px-3 py-1 rounded">
              {currentPointIndex + 1} / {tourPoints.length}
            </div>
            
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigateToPoint(Math.min(tourPoints.length - 1, currentPointIndex + 1))}
              disabled={currentPointIndex === tourPoints.length - 1}
            >
              <span className="material-symbols-outlined">chevron_right</span>
            </Button>
          </div>

          {/* View controls */}
          <div className="flex items-center space-x-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={togglePlayPause}
            >
              <span className="material-symbols-outlined">
                {isPlaying ? 'pause' : 'play_arrow'}
              </span>
            </Button>
            
            <Button
              variant="secondary"
              size="sm"
              onClick={resetView}
            >
              <span className="material-symbols-outlined">refresh</span>
            </Button>
            
            <Button
              variant="secondary"
              size="sm"
              onClick={toggleFullscreen}
            >
              <span className="material-symbols-outlined">fullscreen</span>
            </Button>
            
            <Button
              variant="secondary"
              size="sm"
              onClick={toggleViewMode}
            >
              <span className="material-symbols-outlined">
                {viewMode === '360' ? 'view_in_ar' : '360'}
              </span>
            </Button>
            
            <Button
              variant="secondary"
              size="sm"
              onClick={exportTour}
            >
              <span className="material-symbols-outlined">download</span>
            </Button>
          </div>
        </div>
      )}

      {/* Point selector */}
      <div className="absolute top-4 right-4 bg-black bg-opacity-50 rounded-lg p-2 max-w-48">
        <h4 className="text-white text-sm font-semibold mb-2">Points de visite</h4>
        <div className="space-y-1 max-h-64 overflow-y-auto">
          {tourPoints.map((point, index) => (
            <button
              key={point.id}
              onClick={() => navigateToPoint(index)}
              className={`w-full text-left px-2 py-1 rounded text-sm transition-colors ${
                index === currentPointIndex
                  ? 'bg-primary text-white'
                  : 'text-white hover:bg-white hover:bg-opacity-20'
              }`}
            >
              {point.title}
            </button>
          ))}
        </div>
      </div>

      {/* Current point info */}
      <div className="absolute top-4 left-4 bg-black bg-opacity-50 rounded-lg p-3 max-w-64">
        <h3 className="text-white font-semibold mb-1">{currentPoint.title}</h3>
        <p className="text-gray-300 text-sm">{currentPoint.description}</p>
        
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setShowInfo(!showInfo)}
          className="mt-2"
        >
          <span className="material-symbols-outlined text-sm">info</span>
        </Button>
      </div>

      {/* Instructions */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 rounded-lg px-3 py-2">
        <p className="text-white text-xs">
          Utilisez les flèches pour naviguer • Molette pour zoomer • Espace pour lecture automatique
        </p>
      </div>

      {/* VR Mode placeholder */}
      {viewMode === 'vr' && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-80 z-30">
          <div className="text-white text-center">
            <span className="material-symbols-outlined text-6xl mb-4">view_in_ar</span>
            <h3 className="text-xl font-semibold mb-2">Mode VR</h3>
            <p className="mb-4">Connectez votre casque VR pour une expérience immersive</p>
            <Button onClick={() => setViewMode('360')}>
              Retour au mode 360°
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
