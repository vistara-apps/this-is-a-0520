import React from 'react'
import { motion } from 'framer-motion'
import { Play, User, Settings, LogOut } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import Button from './ui/Button'

export default function Header({ onShowPricing }) {
  const { user, logout } = useAuth()

  return (
    <motion.header 
      className="bg-dark-surface border-b border-dark-border"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Play className="w-4 h-4 text-white fill-current" />
          </div>
          <span className="text-xl font-bold text-white">ClipFlow AI</span>
        </div>

        <div className="flex items-center space-x-4">
          {user ? (
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-300">
                {user.email}
                <span className="ml-2 px-2 py-1 bg-primary/20 text-primary rounded text-xs">
                  {user.subscriptionTier || 'Free'}
                </span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={logout}
                className="flex items-center space-x-2"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </Button>
            </div>
          ) : (
            <Button onClick={onShowPricing}>
              Get Started
            </Button>
          )}
        </div>
      </div>
    </motion.header>
  )
}