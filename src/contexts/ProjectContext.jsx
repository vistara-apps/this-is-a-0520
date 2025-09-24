import React, { createContext, useContext, useState } from 'react'

const ProjectContext = createContext(null)

export function useProject() {
  const context = useContext(ProjectContext)
  if (!context) {
    throw new Error('useProject must be used within a ProjectProvider')
  }
  return context
}

export function ProjectProvider({ children }) {
  const [projects, setProjects] = useState([])

  const createProject = async (projectData) => {
    const newProject = {
      projectId: Date.now().toString(),
      fileName: projectData.file.name,
      visionDescription: projectData.visionDescription,
      style: projectData.style,
      status: 'processing',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      duration: '2:34',
      rawVideoUrl: URL.createObjectURL(projectData.file),
      thumbnailUrl: null,
      finalVideoUrl: null
    }

    setProjects(prev => [newProject, ...prev])

    // Simulate processing time
    setTimeout(() => {
      setProjects(prev => prev.map(project => 
        project.projectId === newProject.projectId
          ? {
              ...project,
              status: 'completed',
              thumbnailUrl: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=225&fit=crop',
              finalVideoUrl: project.rawVideoUrl,
              updatedAt: new Date().toISOString()
            }
          : project
      ))
    }, 3000)

    return newProject
  }

  return (
    <ProjectContext.Provider value={{ projects, createProject }}>
      {children}
    </ProjectContext.Provider>
  )
}