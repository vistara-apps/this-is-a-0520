import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Upload, Video, Image, Download, Eye } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useProject } from '../contexts/ProjectContext'
import Button from './ui/Button'
import FileUpload from './FileUpload'
import ProjectCard from './ProjectCard'
import NewProjectModal from './NewProjectModal'

export default function Dashboard() {
  const { user } = useAuth()
  const { projects } = useProject()
  const [showNewProject, setShowNewProject] = useState(false)

  const stats = [
    { label: 'Videos Processed', value: projects.length, icon: Video },
    { label: 'Hours Saved', value: projects.length * 3.5, icon: Clock },
    { label: 'Thumbnails Generated', value: projects.length * 2, icon: Image },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-white mb-2">
          Welcome back, {user.email.split('@')[0]}!
        </h1>
        <p className="text-gray-400">
          Ready to transform more raw footage into engaging content?
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
      >
        {stats.map((stat, index) => (
          <div key={stat.label} className="bg-dark-surface border border-dark-border rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
              <stat.icon className="w-8 h-8 text-primary" />
            </div>
          </div>
        ))}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-8"
      >
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            onClick={() => setShowNewProject(true)}
            className="flex items-center justify-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>New Project</span>
          </Button>
          <Button variant="outline" className="flex items-center justify-center space-x-2">
            <Upload className="w-5 h-5" />
            <span>Bulk Upload</span>
          </Button>
        </div>
      </motion.div>

      {/* Projects Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-white">Your Projects</h2>
          {projects.length > 0 && (
            <Button variant="outline" size="sm">
              View All
            </Button>
          )}
        </div>

        {projects.length === 0 ? (
          <div className="bg-dark-surface border border-dark-border rounded-lg p-8 text-center">
            <Video className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-white mb-2">No projects yet</h3>
            <p className="text-gray-400 mb-6">
              Upload your first video to start creating amazing content with AI
            </p>
            <Button onClick={() => setShowNewProject(true)}>
              Create Your First Project
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.projectId}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>

      {/* New Project Modal */}
      {showNewProject && (
        <NewProjectModal onClose={() => setShowNewProject(false)} />
      )}
    </div>
  )
}