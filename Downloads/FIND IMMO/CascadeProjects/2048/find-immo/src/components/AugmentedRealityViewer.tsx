'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react'

interface ARModel {
  id: string
  url: string
  scale: { x: number; y: number; z: number }
  position: { x: number; y: number; z: number }
  rotation: { x: number; y: number; z: number }
  animations?: Array<{
    name: string
    duration: number
    loop: boolean
  }>
}

interface ARHotspot {
  id: string
  position: { x: number; y: number; z: number }
  type: 'info' | 'measurement' | 'furniture' | 'appliance'
  title: string
  description: string
  icon: string
  action?: () => void
}

interface ARMeasurement {
  id: string
  type: 'distance' | 'area' | 'height' | 'width' | 'depth'
  value: number
  unit: string
  points: Array<{ x: number; y: number; z: number }>
  accuracy: number
}

interface ARViewerProps {
  propertyId: string
  models: ARModel[]
  floorPlan?: string
  dimensions: { width: number; height: number; depth: number }
  showControls?: boolean
  enableMeasurements?: boolean
  enableFurniturePlacement?: boolean
  className?: string
}

export default function AugmentedRealityViewer({
  propertyId,
  models,
  floorPlan,
  dimensions,
  showControls = true,
  enableMeasurements = true,
  enableFurniturePlacement = false,
  className = ''
}: ARViewerProps) {
  const [isARSupported, setIsARSupported] = useState(false)
  const [isARActive, setIsARActive] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [currentModel, setCurrentModel] = useState<ARModel | null>(null)
  const [hotspots, setHotspots] = useState<ARHotspot[]>([])
  const [measurements, setMeasurements] = useState<ARMeasurement[]>([])
  const [isMeasuring, setIsMeasuring] = useState(false)
  const [measurementType, setMeasurementType] = useState<'distance' | 'area'>('distance')
  const [measurementPoints, setMeasurementPoints] = useState<Array<{ x: number; y: number; z: number }>>([])
  const [placedFurniture, setPlacedFurniture] = useState<Array<{ id: string; position: any; rotation: any }>>([])
  const [arMode, setArMode] = useState<'view' | 'measure' | 'place'>('view')
  const [cameraPermission, setCameraPermission] = useState<'granted' | 'denied' | 'prompt'>('prompt')

  const sceneRef = useRef<HTMLDivElement>(null)
  const rendererRef = useRef<any>(null)
  const cameraRef = useRef<any>(null)
  const arSessionRef = useRef<any>(null)

  // Initialize AR
  useEffect(() => {
    initializeAR()
    return () => {
      cleanupAR()
    }
  }, [])

  const initializeAR = async () => {
    try {
      // Check WebXR support
      if (!(navigator as any).xr) {
        console.warn('WebXR not supported')
        setIsARSupported(false)
        setIsLoading(false)
        return
      }

      // Check for AR support
      const isSupported = await (navigator as any).xr?.isSessionSupported('immersive-ar')
      setIsARSupported(isSupported)

      if (!isSupported) {
        setIsLoading(false)
        return
      }

      // Request camera permission
      await requestCameraPermission()

      setIsLoading(false)
    } catch (error) {
      console.error('AR initialization failed:', error)
      setIsARSupported(false)
      setIsLoading(false)
    }
  }

  const requestCameraPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      })
      stream.getTracks().forEach(track => track.stop())
      setCameraPermission('granted')
    } catch (error) {
      console.error('Camera permission denied:', error)
      setCameraPermission('denied')
    }
  }

  // Start AR session
  const startARSession = async () => {
    if (!isARSupported || cameraPermission !== 'granted') {
      return
    }

    try {
      const session = await navigator.xr!.requestSession('immersive-ar', {
        requiredFeatures: ['local', 'dom-overlay'],
        optionalFeatures: ['hit-test', 'anchors']
      })

      arSessionRef.current = session

      // Setup render loop
      setupRenderLoop(session)

      // Initialize scene
      initializeScene()

      setIsARActive(true)
    } catch (error) {
      console.error('Failed to start AR session:', error)
    }
  }

  // Stop AR session
  const stopARSession = async () => {
    if (arSessionRef.current) {
      await arSessionRef.current.end()
      arSessionRef.current = null
      setIsARActive(false)
    }
  }

  // Setup render loop
  const setupRenderLoop = (session: any) => {
    // Initialize Three.js scene (simplified)
    const scene = { scene: {}, camera: {}, renderer: {} }
    rendererRef.current = scene.renderer

    session.requestAnimationFrame((onAnimationFrame: any) => {
      onAnimationFrame(session, scene.scene, scene.renderer)
    })
  }

  // Initialize 3D scene
  const initializeScene = () => {
    // Load property models
    loadPropertyModels()

    // Create AR hotspots
    createARHotspots()

    // Setup measurement tools
    if (enableMeasurements) {
      setupMeasurementTools()
    }

    // Setup furniture placement
    if (enableFurniturePlacement) {
      setupFurniturePlacement()
    }
  }

  // Load 3D models
  const loadPropertyModels = async () => {
    for (const model of models) {
      try {
        // Load 3D model (GLB/GLTF format)
        const loadedModel = await load3DModel(model.url)
        
        // Add to scene
        addToScene(loadedModel, model)
      } catch (error) {
        console.error('Failed to load model:', model.url, error)
      }
    }
  }

  // Load 3D model
  const load3DModel = (url: string): Promise<any> => {
    return new Promise((resolve, reject) => {
      const loader = { /* Three.js GLTFLoader */ }
      // @ts-ignore
      loader.load(
        url,
        (gltf: any) => resolve(gltf.scene),
        (error: any) => reject(error)
      )
    })
  }

  // Add model to scene
  const addToScene = (model: any, config: ARModel) => {
    // Apply transformations
    model.scale.set(config.scale.x, config.scale.y, config.scale.z)
    model.position.set(config.position.x, config.position.y, config.position.z)
    model.rotation.set(config.rotation.x, config.rotation.y, config.rotation.z)

    // Add animations
    if (config.animations) {
      // Setup animation mixer
      model.animations = config.animations
    }
  }

  // Create AR hotspots
  const createARHotspots = () => {
    const newHotspots: ARHotspot[] = [
      {
        id: 'info-1',
        position: { x: 0, y: 1, z: 0 },
        type: 'info',
        title: 'Cuisine moderne',
        description: 'Cuisine équipée avec électroménager moderne',
        icon: 'kitchen'
      },
      {
        id: 'info-2',
        position: { x: 2, y: 0, z: 1 },
        type: 'info',
        title: 'Salon spacieux',
        description: 'Salon lumineux avec vue sur le jardin',
        icon: 'living_room'
      },
      {
        id: 'measurement-1',
        position: { x: 0, y: 0, z: 0 },
        type: 'measurement',
        title: 'Mesurer cette pièce',
        description: 'Cliquez pour mesurer les dimensions',
        icon: 'straighten'
      }
    ]

    setHotspots(newHotspots)
  }

  // Setup measurement tools
  const setupMeasurementTools = () => {
    // Create measurement UI
    const measurementTools = {
      distance: {
        icon: 'straighten',
        label: 'Distance',
        description: 'Mesurer la distance entre deux points'
      },
      area: {
        icon: 'crop_square',
        label: 'Surface',
        description: 'Mesurer la surface d\'une pièce'
      },
      height: {
        icon: 'height',
        label: 'Hauteur',
        description: 'Mesurer la hauteur sous plafond'
      }
    }

    // Add measurement tools to UI
    updateMeasurementUI(measurementTools)
  }

  // Setup furniture placement
  const setupFurniturePlacement = () => {
    const furnitureCatalog = [
      { id: 'sofa-1', name: 'Canapé 3 places', url: '/models/furniture/sofa.glb', category: 'seating' },
      { id: 'table-1', name: 'Table à manger', url: '/models/furniture/dining-table.glb', category: 'dining' },
      { id: 'bed-1', name: 'Lit double', url: '/models/furniture/bed.glb', category: 'bedroom' },
      { id: 'wardrobe-1', name: 'Armoire', url: '/models/furniture/wardrobe.glb', category: 'storage' }
    ]

    updateFurnitureUI(furnitureCatalog)
  }

  // Handle AR interaction
  const handleARInteraction = (event: any) => {
    const hitTestResults = event.frame.getHitTestResults()

    for (const hit of hitTestResults) {
      const hotspot = hotspots.find(h => 
        Math.abs(h.position.x - hit.hitPose.transform.position.x) < 0.5 &&
        Math.abs(h.position.y - hit.hitPose.transform.position.y) < 0.5 &&
        Math.abs(h.position.z - hit.hitPose.transform.position.z) < 0.5
      )

      if (hotspot) {
        handleHotspotClick(hotspot)
        break
      }
    }
  }

  // Handle hotspot click
  const handleHotspotClick = (hotspot: ARHotspot) => {
    switch (hotspot.type) {
      case 'info':
        showPropertyInfo(hotspot)
        break
      case 'measurement':
        startMeasurement('distance')
        break
      case 'furniture':
        // openFurnitureSelector(hotspot.position)
        break
      case 'appliance':
        showApplianceInfo(hotspot)
        break
    }
  }

  // Show property info
  const showPropertyInfo = (hotspot: ARHotspot) => {
    // Display information panel
    const infoPanel = {
      title: hotspot.title,
      description: hotspot.description,
      actions: ['Voir photos', 'Planifier visite', 'Ajouter aux favoris']
    }

    updateInfoPanel(infoPanel)
  }

  // Start measurement
  const startMeasurement = (type: 'distance' | 'area' | 'height' | 'width' | 'depth') => {
    setIsMeasuring(true)
    setMeasurementType(type)
    setMeasurementPoints([])
    setArMode('measure')
  }

  // Handle measurement click
  const handleMeasurementClick = (position: { x: number; y: number; z: number }) => {
    if (!isMeasuring) return

    const newPoints = [...measurementPoints, position]
    setMeasurementPoints(newPoints)

    if (measurementType === 'distance' && newPoints.length === 2) {
      completeMeasurement('distance', newPoints)
    } else if (measurementType === 'area' && newPoints.length === 4) {
      completeMeasurement('area', newPoints)
    }
  }

  // Complete measurement
  const completeMeasurement = (type: ARMeasurement['type'], points: Array<{ x: number; y: number; z: number }>) => {
    let value = 0
    let unit = 'm'

    switch (type) {
      case 'distance':
        value = calculateDistance(points[0], points[1])
        break
      case 'area':
        value = calculateArea(points)
        unit = 'm²'
        break
      case 'height':
        value = Math.abs(points[1].y - points[0].y)
        break
      case 'width':
        value = Math.abs(points[1].x - points[0].x)
        break
      case 'depth':
        value = Math.abs(points[1].z - points[0].z)
        break
    }

    const measurement: ARMeasurement = {
      id: `measurement-${Date.now()}`,
      type,
      value,
      unit,
      points,
      accuracy: 0.95 // 95% accuracy
    }

    setMeasurements([...measurements, measurement])
    setIsMeasuring(false)
    setMeasurementPoints([])
    setArMode('view')
  }

  // Calculate distance between two points
  const calculateDistance = (p1: any, p2: any): number => {
    return Math.sqrt(
      Math.pow(p2.x - p1.x, 2) +
      Math.pow(p2.y - p1.y, 2) +
      Math.pow(p2.z - p1.z, 2)
    )
  }

  // Calculate area from 4 points
  const calculateArea = (points: Array<{ x: number; y: number; z: number }>): number => {
    // Simplified area calculation (project to 2D)
    const area2D = Math.abs(
      (points[0].x * (points[1].y - points[3].y) +
       points[1].x * (points[2].y - points[0].y) +
       points[2].x * (points[3].y - points[1].y) +
       points[3].x * (points[0].y - points[2].y))
    ) / 2

    return area2D
  }

  // Place furniture
  const placeFurniture = (furnitureId: string, position: any) => {
    const furniture = {
      id: furnitureId,
      position,
      rotation: { x: 0, y: 0, z: 0 },
      scale: { x: 1, y: 1, z: 1 }
    }

    setPlacedFurniture([...placedFurniture, furniture])
  }

  // Take AR screenshot
  const takeARScreenshot = () => {
    if (!rendererRef.current) return

    const canvas = rendererRef.current.domElement
    const dataUrl = canvas.toDataURL('image/png')

    // Download screenshot
    const link = document.createElement('a')
    link.download = `ar-screenshot-${propertyId}-${Date.now()}.png`
    link.href = dataUrl
    link.click()
  }

  // Share AR experience
  const shareARExperience = async () => {
    const shareData = {
      title: `Visite AR - Bien immobilier ${propertyId}`,
      text: 'Découvrez ce bien en réalité augmentée',
      url: `${window.location.href}?ar=true`
    }

    if (navigator.share) {
      try {
        await navigator.share(shareData)
      } catch (error) {
        console.error('Share failed:', error)
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(shareData.url)
    }
  }

  // Update UI helpers
  const updateMeasurementUI = (tools: any) => {
    // Update measurement UI
    console.log('Measurement tools updated:', tools)
  }

  const updateFurnitureUI = (catalog: any[]) => {
    // Update furniture catalog UI
    console.log('Furniture catalog updated:', catalog)
  }

  const updateInfoPanel = (panel: any) => {
    // Update info panel UI
    console.log('Info panel updated:', panel)
  }

  // Cleanup AR
  const cleanupAR = () => {
    if (arSessionRef.current) {
      arSessionRef.current.end()
    }
    
    if (rendererRef.current) {
      rendererRef.current.dispose()
    }
  }

  if (isLoading) {
    return (
      <div className={`flex items-center justify-center h-96 bg-gray-100 ${className}`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Initialisation de la réalité augmentée...</p>
        </div>
      </div>
    )
  }

  if (!isARSupported) {
    return (
      <div className={`flex items-center justify-center h-96 bg-gray-100 ${className}`}>
        <div className="text-center">
          <span className="material-symbols-outlined text-6xl text-gray-400 mb-4">view_in_ar</span>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Réalité Augmentée Non Supportée</h3>
          <p className="text-gray-600 mb-4">Votre navigateur ne supporte pas la réalité augmentée.</p>
          <p className="text-sm text-gray-500">Utilisez un navigateur moderne compatible WebXR.</p>
        </div>
      </div>
    )
  }

  if (cameraPermission === 'denied') {
    return (
      <div className={`flex items-center justify-center h-96 bg-gray-100 ${className}`}>
        <div className="text-center">
          <span className="material-symbols-outlined text-6xl text-red-400 mb-4">camera_alt</span>
          <h3 className="text-xl font-semibold text-red-700 mb-2">Permission Caméra Requise</h3>
          <p className="text-red-600 mb-4">L'accès à la caméra est nécessaire pour la réalité augmentée.</p>
          <button
            onClick={requestCameraPermission}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Autoriser l'accès
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={`relative bg-black rounded-lg overflow-hidden ${className}`}>
      {/* AR Scene Container */}
      <div 
        ref={sceneRef}
        className="w-full h-full relative"
        style={{ minHeight: '600px' }}
      >
        {/* AR Scene will be rendered here */}
      </div>

      {/* AR Controls */}
      {showControls && isARActive && (
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10">
          {/* Mode Selection */}
          <div className="flex items-center space-x-2 bg-black bg-opacity-50 rounded-lg p-2">
            <button
              onClick={() => setArMode('view')}
              className={`px-3 py-1 rounded text-sm transition-colors ${
                arMode === 'view' ? 'bg-primary text-white' : 'bg-gray-600 text-white'
              }`}
            >
              Vue
            </button>
            
            {enableMeasurements && (
              <button
                onClick={() => setArMode('measure')}
                className={`px-3 py-1 rounded text-sm transition-colors ${
                  arMode === 'measure' ? 'bg-primary text-white' : 'bg-gray-600 text-white'
                }`}
              >
                Mesurer
              </button>
            )}
            
            {enableFurniturePlacement && (
              <button
                onClick={() => setArMode('place')}
                className={`px-3 py-1 rounded text-sm transition-colors ${
                  arMode === 'place' ? 'bg-primary text-white' : 'bg-gray-600 text-white'
                }`}
              >
                Placer
              </button>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <button
              onClick={takeARScreenshot}
              className="p-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
              title="Capturer l'écran"
            >
              <span className="material-symbols-outlined">photo_camera</span>
            </button>
            
            <button
              onClick={shareARExperience}
              className="p-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
              title="Partager"
            >
              <span className="material-symbols-outlined">share</span>
            </button>
            
            <button
              onClick={stopARSession}
              className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              title="Quitter l'AR"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
        </div>
      )}

      {/* Measurement Overlay */}
      {isMeasuring && (
        <div className="absolute top-4 left-4 bg-black bg-opacity-50 rounded-lg p-3 text-white">
          <p className="text-sm font-medium mb-2">
            {measurementType === 'distance' ? 'Cliquez sur 2 points' : 'Cliquez sur 4 points'}
          </p>
          <button
            onClick={() => setIsMeasuring(false)}
            className="px-3 py-1 bg-red-600 text-white rounded text-sm"
          >
            Annuler
          </button>
        </div>
      )}

      {/* Start AR Button */}
      {!isARActive && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-75">
          <div className="text-center">
            <span className="material-symbols-outlined text-6xl text-white mb-4">view_in_ar</span>
            <h3 className="text-2xl font-bold text-white mb-2">Visite en Réalité Augmentée</h3>
            <p className="text-gray-300 mb-6">Placez votre téléphone et explorez le bien en 3D</p>
            
            <button
              onClick={startARSession}
              className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Démarrer l'expérience AR
            </button>
          </div>
        </div>
      )}

      {/* AR Instructions */}
      {isARActive && (
        <div className="absolute top-4 right-4 bg-black bg-opacity-50 rounded-lg p-3 text-white max-w-48">
          <h4 className="font-semibold mb-2">Instructions AR</h4>
          <ul className="text-sm space-y-1">
            <li>• Déplacez votre téléphone pour explorer</li>
            <li>• Approchez-vous des hotspots pour voir les détails</li>
            {enableMeasurements && <li>• Utilisez le mode mesure</li>}
            {enableFurniturePlacement && <li>• Placez des meubles virtuellement</li>}
          </ul>
        </div>
      )}
    </div>
  )
}
