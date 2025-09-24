import React, { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Upload, File, X } from 'lucide-react'

export default function FileUpload({ onFileSelect, accept = "video/*" }) {
  const [isDragOver, setIsDragOver] = useState(false)
  const [selectedFile, setSelectedFile] = useState(null)
  const fileInputRef = useRef(null)

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragOver(false)
    
    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFileSelect(files[0])
    }
  }

  const handleFileSelect = (file) => {
    if (file) {
      setSelectedFile(file)
      onFileSelect(file)
    }
  }

  const handleBrowse = () => {
    fileInputRef.current?.click()
  }

  const handleRemove = () => {
    setSelectedFile(null)
    onFileSelect(null)
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <div className="w-full">
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        onChange={(e) => handleFileSelect(e.target.files[0])}
        className="hidden"
      />

      {selectedFile ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-dark-bg border border-dark-border rounded-lg p-4"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                <File className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="font-medium text-white">{selectedFile.name}</div>
                <div className="text-sm text-gray-400">{formatFileSize(selectedFile.size)}</div>
              </div>
            </div>
            <button
              onClick={handleRemove}
              className="text-gray-400 hover:text-white transition-colors duration-200"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors duration-200 cursor-pointer ${
            isDragOver
              ? 'border-primary bg-primary/5'
              : 'border-dark-border hover:border-gray-500'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={handleBrowse}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Upload className={`w-12 h-12 mx-auto mb-4 ${isDragOver ? 'text-primary' : 'text-gray-400'}`} />
          <div className="text-lg font-medium text-white mb-2">
            {isDragOver ? 'Drop your video here' : 'Upload your video'}
          </div>
          <div className="text-gray-400 mb-4">
            Drag and drop your video file here, or click to browse
          </div>
          <div className="text-sm text-gray-500">
            Supports MP4, MOV, AVI (max 500MB)
          </div>
        </motion.div>
      )}
    </div>
  )
}