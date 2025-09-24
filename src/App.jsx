import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import Hero from './components/Hero'
import Dashboard from './components/Dashboard'
import PricingModal from './components/PricingModal'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { ProjectProvider } from './contexts/ProjectContext'

function AppContent() {
  const { user } = useAuth()
  const [showPricing, setShowPricing] = useState(false)

  return (
    <div className="min-h-screen bg-dark-bg">
      <Header onShowPricing={() => setShowPricing(true)} />
      
      <AnimatePresence mode="wait">
        {user ? (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ProjectProvider>
              <Dashboard />
            </ProjectProvider>
          </motion.div>
        ) : (
          <motion.div
            key="hero"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Hero onShowPricing={() => setShowPricing(true)} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showPricing && (
          <PricingModal onClose={() => setShowPricing(false)} />
        )}
      </AnimatePresence>
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}