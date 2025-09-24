import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { X, Upload } from 'lucide-react'
import { useProject } from '../contexts/ProjectContext'
import Button from './ui/Button'
import FileUpload from './FileUpload'
import TextInput from './ui/TextInput'

export default function NewProjectModal({ onClose }) {
  const { createProject } = useProject()
  const [step, setStep] = useState(1)
  const [projectData, setProjectData] = useState({
    file: null,
    visionDescription: '',
    style: 'energetic'
  })

  const handleFileUpload = (file) => {
    setProjectData(prev => ({ ...prev, file }))
    setStep(2)
  }

  const handleSubmit = async () => {
    if (projectData.file && projectData.visionDescription) {
      await createProject({
        file: projectData.file,
        visionDescription: projectData.visionDescription,
        style: projectData.style
      })
      onClose()
    }
  }

  const styleOptions = [
    { value: 'energetic', label: 'Energetic & Dynamic', description: 'Fast cuts, vibrant colors, upbeat pacing' },
    { value: 'cinematic', label: 'Cinematic & Professional', description: 'Smooth transitions, color grading, dramatic timing' },
    { value: 'minimal', label: 'Clean & Minimal', description: 'Simple cuts, clean aesthetics, focused content' },
    { value: 'viral', label: 'Social Media Viral', description: 'Hook-heavy, engagement-optimized, trending styles' }
  ]

  return (
    <motion.div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-dark-surface border border-dark-border rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Create New Project</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors duration-200"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Indicator */}
        <div className="flex items-center mb-8">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-primary text-white' : 'bg-gray-600 text-gray-400'}`}>
            1
          </div>
          <div className={`flex-1 h-1 mx-2 ${step >= 2 ? 'bg-primary' : 'bg-gray-600'}`}></div>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-primary text-white' : 'bg-gray-600 text-gray-400'}`}>
            2
          </div>
        </div>

        {/* Step 1: File Upload */}
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h3 className="text-lg font-semibold text-white mb-4">Upload Your Video</h3>
            <p className="text-gray-400 mb-6">
              Upload your raw footage and we'll transform it into engaging content.
            </p>
            <FileUpload onFileSelect={handleFileUpload} />
          </motion.div>
        )}

        {/* Step 2: Vision & Style */}
        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Describe Your Vision</h3>
              <TextInput
                variant="multiline"
                placeholder="Describe how you want your video to look and feel. For example: 'Make this more energetic and engaging for YouTube, with dynamic cuts and vibrant colors.'"
                value={projectData.visionDescription}
                onChange={(e) => setProjectData(prev => ({ ...prev, visionDescription: e.target.value }))}
                rows={4}
              />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Choose a Style</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {styleOptions.map((style) => (
                  <button
                    key={style.value}
                    onClick={() => setProjectData(prev => ({ ...prev, style: style.value }))}
                    className={`p-4 rounded-lg border-2 text-left transition-colors duration-200 ${
                      projectData.style === style.value
                        ? 'border-primary bg-primary/10'
                        : 'border-dark-border hover:border-gray-500'
                    }`}
                  >
                    <div className="font-medium text-white mb-1">{style.label}</div>
                    <div className="text-sm text-gray-400">{style.description}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button 
                onClick={handleSubmit}
                disabled={!projectData.visionDescription.trim()}
                className="flex-1"
              >
                Start Processing
              </Button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  )
}