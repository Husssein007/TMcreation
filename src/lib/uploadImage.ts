import { supabase } from './supabase'

/**
 * Upload an image to ImgBB (FREE - Unlimited uploads, 32MB max per image)
 * @param file - The image file to upload
 * @returns The permanent public URL
 */
export async function uploadToImgBB(file: File): Promise<string> {
  const apiKey = import.meta.env.VITE_IMGBB_API_KEY

  if (!apiKey) {
    throw new Error('ImgBB API key not configured')
  }

  const formData = new FormData()
  formData.append('key', apiKey)
  formData.append('image', file)

  try {
    const response = await fetch('https://api.imgbb.com/1/upload', {
      method: 'POST',
      body: formData,
    })

    if (!response.ok) {
      const error = await response.json()
      console.error('ImgBB error:', error)
      throw new Error(error.error?.message || 'Upload failed')
    }

    const data = await response.json()
    
    if (!data.success) {
      throw new Error(data.error?.message || 'Upload failed')
    }

    // Return the permanent URL (never expires)
    return data.data.url
  } catch (error) {
    console.error('ImgBB upload error:', error)
    throw error
  }
}

/**
 * Main upload function - uses ImgBB (free unlimited)
 */
export async function uploadImage(file: File): Promise<string> {
  // Validate file size (ImgBB max: 32MB)
  if (file.size > 32 * 1024 * 1024) {
    throw new Error('Image too large. Maximum size is 32MB.')
  }

  return await uploadToImgBB(file)
}
