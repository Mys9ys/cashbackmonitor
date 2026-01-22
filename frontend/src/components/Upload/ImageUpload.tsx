import React, { useState } from 'react'

interface ImageUploadProps {
  onUpload: (file: File) => void;
  accept?: string;
  label: string;
  previewUrl?: string | null;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ 
  onUpload, 
  accept = "image/*", 
  label, 
  previewUrl 
}) => {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(previewUrl || null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
      onUpload(selectedFile)
      
      // Create preview
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result as string)
      }
      reader.readAsDataURL(selectedFile)
    }
  }

  const handleRemove = () => {
    setFile(null)
    setPreview(null)
    onUpload(null!)
  }

  return (
    <div className="image-upload">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      
      <div className="flex items-center space-x-4">
        <div className="relative">
          <input
            type="file"
            accept={accept}
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-gray-400 transition-colors">
            {preview ? (
              <img 
                src={preview} 
                alt="Preview" 
                className="max-h-32 mx-auto rounded"
              />
            ) : (
              <span className="text-gray-500">Click to upload image</span>
            )}
          </div>
        </div>
        
        {preview && (
          <button
            type="button"
            onClick={handleRemove}
            className="px-3 py-1 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors"
          >
            Remove
          </button>
        )}
      </div>
      
      {file && (
        <p className="mt-2 text-sm text-gray-600">Selected: {file.name}</p>
      )}
    </div>
  )
}

export default ImageUpload