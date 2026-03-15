import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ImageUpload from '@/components/ImageUpload'

describe('ImageUpload', () => {
  const mockImages = ['image1.jpg', 'image2.jpg']
  const mockOnImagesChange = jest.fn()

  beforeEach(() => {
    mockOnImagesChange.mockClear()
  })

  it('renders upload area when no images', () => {
    render(
      <ImageUpload 
        images={[]} 
        onImagesChange={mockOnImagesChange}
      />
    )

    expect(screen.getByText(/Ajoutez des photos/)).toBeInTheDocument()
    expect(screen.getByText(/Glissez-déposez ou cliquez/)).toBeInTheDocument()
  })

  it('displays existing images', () => {
    render(
      <ImageUpload 
        images={mockImages} 
        onImagesChange={mockOnImagesChange}
      />
    )

    expect(screen.getByText('Photo principale')).toBeInTheDocument()
    expect(screen.getByText('Photo 2')).toBeInTheDocument()
  })

  it('calls onImagesChange when image is added', async () => {
    const file = new File(['test'], 'test.jpg', { type: 'image/jpeg' })
    
    render(
      <ImageUpload 
        images={[]} 
        onImagesChange={mockOnImagesChange}
      />
    )

    const input = screen.getByRole('button') // The upload area acts as a button
    const fileInput = screen.getByLabelText(/Ajoutez des photos/).querySelector('input[type="file"]')
    
    if (fileInput) {
      await userEvent.upload(fileInput, file)
      
      await waitFor(() => {
        expect(mockOnImagesChange).toHaveBeenCalledWith(['blob:test.jpg'])
      })
    }
  })

  it('removes image when remove button is clicked', async () => {
    render(
      <ImageUpload 
        images={mockImages} 
        onImagesChange={mockOnImagesChange}
      />
    )

    const removeButtons = screen.getAllByRole('button').filter(button => 
      button.querySelector('span[class*="close"]')
    )

    await userEvent.click(removeButtons[0])

    expect(mockOnImagesChange).toHaveBeenCalledWith([mockImages[1]])
  })

  it('validates file type', async () => {
    const file = new File(['test'], 'test.txt', { type: 'text/plain' })
    
    render(
      <ImageUpload 
        images={[]} 
        onImagesChange={mockOnImagesChange}
      />
    )

    const fileInput = screen.getByLabelText(/Ajoutez des photos/).querySelector('input[type="file"]')
    
    if (fileInput) {
      await userEvent.upload(fileInput, file)
      
      // Should not call onImagesChange for invalid file type
      expect(mockOnImagesChange).not.toHaveBeenCalled()
    }
  })

  it('validates file size', async () => {
    // Create a large file ( > 5MB )
    const largeFile = new File(['x'.repeat(6 * 1024 * 1024)], 'large.jpg', { type: 'image/jpeg' })
    
    render(
      <ImageUpload 
        images={[]} 
        onImagesChange={mockOnImagesChange}
      />
    )

    const fileInput = screen.getByLabelText(/Ajoutez des photos/).querySelector('input[type="file"]')
    
    if (fileInput) {
      await userEvent.upload(fileInput, largeFile)
      
      // Should not call onImagesChange for oversized file
      expect(mockOnImagesChange).not.toHaveBeenCalled()
    }
  })

  it('respects maxImages limit', async () => {
    const file = new File(['test'], 'test.jpg', { type: 'image/jpeg' })
    
    render(
      <ImageUpload 
        images={['img1.jpg', 'img2.jpg', 'img3.jpg']} 
        onImagesChange={mockOnImagesChange}
        maxImages={3}
      />
    )

    const fileInput = screen.getByLabelText(/Ajoutez des photos/).querySelector('input[type="file"]')
    
    if (fileInput) {
      await userEvent.upload(fileInput, file)
      
      // Should not add image when at max limit
      expect(mockOnImagesChange).not.toHaveBeenCalled()
      expect(screen.getByText(/Maximum 3 images/)).toBeInTheDocument()
    }
  })

  it('shows upload progress during upload', async () => {
    const file = new File(['test'], 'test.jpg', { type: 'image/jpeg' })
    
    render(
      <ImageUpload 
        images={[]} 
        onImagesChange={mockOnImagesChange}
      />
    )

    const fileInput = screen.getByLabelText(/Ajoutez des photos/).querySelector('input[type="file"]')
    
    if (fileInput) {
      await userEvent.upload(fileInput, file)
      
      // Check for progress indicator
      await waitFor(() => {
        expect(screen.getByText(/Upload en cours/)).toBeInTheDocument()
      })
    }
  })

  it('displays tips for better photos', () => {
    render(
      <ImageUpload 
        images={[]} 
        onImagesChange={mockOnImagesChange}
      />
    )

    expect(screen.getByText('Conseils pour de belles photos')).toBeInTheDocument()
    expect(screen.getByText(/Utilisez un appareil photo de bonne qualité/)).toBeInTheDocument()
  })
})
