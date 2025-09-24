import React from 'react'
import { motion } from 'framer-motion'
import { Download, Eye, Clock, CheckCircle, Loader, Image } from 'lucide-react'
import Button from './ui/Button'

export default function ProjectCard({ project }) {
  const getStatusIcon = () => {
    switch (project.status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-400" />
      case 'processing':
        return <Loader className="w-4 h-4 text-blue-400 animate-spin" />
      default:
        return <Clock className="w-4 h-4 text-yellow-400" />
    }
  }

  const getStatusText = () => {
    switch (project.status) {
      case 'completed':
        return 'Ready'
      case 'processing':
        return 'Processing...'
      default:
        return 'Pending'
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <motion.div
      className="bg-dark-surface border border-dark-border rounded-lg overflow-hidden hover:border-primary/50 transition-colors duration-200"
      whileHover={{ y: -2 }}
    >
      {/* Thumbnail */}
      <div className="aspect-video bg-gradient-to-br from-gray-700 to-gray-800 relative flex items-center justify-center">
        {project.thumbnailUrl ? (
          <img 
            src={project.thumbnailUrl} 
            alt="Project thumbnail"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-center">
            <Image className="w-12 h-12 text-gray-500 mx-auto mb-2" />
            <span className="text-sm text-gray-500">Thumbnail Generating...</span>
          </div>
        )}
        
        <div className="absolute top-2 right-2 flex items-center space-x-1 bg-black/60 backdrop-blur-sm rounded px-2 py-1">
          {getStatusIcon()}
          <span className="text-xs text-white">{getStatusText()}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-medium text-white mb-2 truncate">
          {project.fileName || `Project ${project.projectId.slice(-8)}`}
        </h3>
        
        <p className="text-sm text-gray-400 mb-3 line-clamp-2">
          {project.visionDescription || 'AI-enhanced video processing with automated editing and style optimization.'}
        </p>

        <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
          <span>Created {formatDate(project.createdAt)}</span>
          {project.duration && (
            <span>{project.duration}</span>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          {project.status === 'completed' ? (
            <>
              <Button size="sm" className="flex-1 flex items-center justify-center space-x-1">
                <Download className="w-4 h-4" />
                <span>Download</span>
              </Button>
              <Button variant="outline" size="sm" className="flex items-center justify-center">
                <Eye className="w-4 h-4" />
              </Button>
            </>
          ) : (
            <Button variant="outline" size="sm" className="flex-1" disabled>
              {project.status === 'processing' ? 'Processing...' : 'Queued'}
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  )
}