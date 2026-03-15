'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'

interface ImageUploadProps {
  images: string[]
  onImagesChange: (images: string[]) => void
  maxImages?: number
  className?: string
}

export default function ImageUpload({ images, onImagesChange, maxImages = 6, className = '' }: ImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (images.length + acceptedFiles.length > maxImages) {
      alert(`Maximum ${maxImages} images autorisées`)
      return
    }

    setIsUploading(true)
    setUploadProgress(0)

    const newImages: string[] = []

    for (let i = 0; i < acceptedFiles.length; i++) {
      const file = acceptedFiles[i]
      
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert(`${file.name} n'est pas une image valide`)
        continue
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert(`${file.name} est trop volumineux (max 5MB)`)
        continue
      }

      try {
        // Mock upload - en production, utiliser un vrai service d'upload
        const imageUrl = await mockUploadImage(file)
        newImages.push(imageUrl)
        
        // Update progress
        setUploadProgress(((i + 1) / acceptedFiles.length) * 100)
        
        // Small delay for demo
        await new Promise(resolve => setTimeout(resolve, 300))
      } catch (error) {
        console.error('Upload error:', error)
        alert(`Erreur lors de l'upload de ${file.name}`)
      }
    }

    onImagesChange([...images, ...newImages])
    setIsUploading(false)
    setUploadProgress(0)
  }, [images, maxImages, onImagesChange])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    maxFiles: maxImages - images.length,
    disabled: isUploading || images.length >= maxImages
  })

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index)
    onImagesChange(newImages)
  }

  const mockUploadImage = async (file: File): Promise<string> => {
    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Create a mock URL (en production, ce serait l'URL du serveur)
    return URL.createObjectURL(file)
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Upload Area */}
      {images.length < maxImages && (
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
            isDragActive
              ? 'border-primary bg-primary/5'
              : isUploading
              ? 'border-gray-300 bg-gray-50 cursor-not-allowed'
              : 'border-border hover:border-primary hover:bg-primary/5'
          }`}
        >
          <input {...getInputProps()} />
          
          {isUploading ? (
            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <span className="material-symbols-outlined text-primary text-2xl animate-spin">refresh</span>
              </div>
              <div>
                <p className="font-medium text-text">Upload en cours...</p>
                <p className="text-sm text-text-muted">{Math.round(uploadProgress)}%</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <span className="material-symbols-outlined text-primary text-2xl">
                  {isDragActive ? 'cloud_upload' : 'add_photo_alternate'}
                </span>
              </div>
              <div>
                <p className="font-medium text-text">
                  {isDragActive ? 'Déposez les images ici' : 'Ajoutez des photos'}
                </p>
                <p className="text-sm text-text-muted">
                  Glissez-déposez ou cliquez pour sélectionner
                </p>
                <p className="text-xs text-text-muted mt-2">
                  JPG, PNG, WebP • Max 5MB par image • {maxImages} images maximum
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Image Grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <div key={index} className="relative group">
              <div className="aspect-square rounded-lg overflow-hidden bg-surface">
                <img
                  src={image}
                  alt={`Image ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              
              {/* Remove Button */}
              <button
                onClick={() => removeImage(index)}
                className="absolute top-2 right-2 bg-danger/90 backdrop-blur-md text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
              
              {/* Image Number */}
              <div className="absolute bottom-2 left-2 bg-surface/90 backdrop-blur-md text-primary px-2 py-1 rounded text-xs font-medium">
                {index === 0 ? 'Photo principale' : `Photo ${index + 1}`}
              </div>
            </div>
          ))}
          
          {/* Add More Button */}
          {images.length < maxImages && (
            <div
              {...getRootProps()}
              className="aspect-square rounded-lg border-2 border-dashed border-border flex flex-col items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors"
            >
              <input {...getInputProps()} />
              <span className="material-symbols-outlined text-primary text-2xl mb-2">add</span>
              <span className="text-sm text-text-muted">Ajouter</span>
            </div>
          )}
        </div>
      )}

      {/* Tips */}
      <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
        <h4 className="font-medium text-primary mb-2">Conseils pour de belles photos</h4>
        <ul className="text-sm text-text-muted space-y-1">
          <li>• Utilisez un appareil photo de bonne qualité</li>
          <li>• Prenez les photos pendant la journée avec lumière naturelle</li>
          <li>• Montrez toutes les pièces importantes</li>
          <li>• Évitez les photos floues ou sombres</li>
          <li>• La photo principale doit être la plus attrayante</li>
        </ul>
      </div>
    </div>
  )
}
