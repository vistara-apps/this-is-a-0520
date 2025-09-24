import React from 'react'
import { motion } from 'framer-motion'
import { Play, Users, Clock, TrendingUp } from 'lucide-react'

export default function VideoPreview() {
  return (
    <div className="relative">
      {/* Main Video Interface */}
      <motion.div
        className="bg-dark-surface rounded-2xl shadow-2xl border border-dark-border overflow-hidden"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="bg-dark-bg px-4 py-3 border-b border-dark-border">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="ml-4 text-sm text-gray-400">ClipFlow AI Editor</span>
          </div>
        </div>

        {/* Video Preview Area */}
        <div className="aspect-video bg-gradient-to-br from-gray-900 to-gray-800 relative flex items-center justify-center">
          <div className="absolute inset-0 bg-video-preview opacity-50"></div>
          
          {/* Simulated Video Content */}
          <div className="relative z-10 text-center">
            <motion.div
              className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/20 cursor-pointer hover:bg-white/20 transition-colors duration-200"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Play className="w-8 h-8 text-white fill-current ml-1" />
            </motion.div>
            <p className="text-white/80 mt-4 font-medium">Preview: Business Meeting Highlights</p>
          </div>

          {/* Processing Overlay */}
          <motion.div
            className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm flex items-center space-x-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 }}
          >
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            <span>AI Processing</span>
          </motion.div>
        </div>

        {/* Timeline */}
        <div className="p-4 space-y-4">
          <div className="flex items-center justify-between text-sm text-gray-400">
            <span>0:00</span>
            <span>2:34</span>
          </div>
          
          <div className="bg-gray-700 rounded-full h-2 relative overflow-hidden">
            <motion.div
              className="bg-primary h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: '65%' }}
              transition={{ duration: 2, delay: 0.5 }}
            ></motion.div>
          </div>

          {/* Thumbnail Strips */}
          <div className="grid grid-cols-6 gap-2">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <motion.div
                key={i}
                className="aspect-video bg-gray-600 rounded border-2 border-transparent hover:border-primary cursor-pointer transition-colors duration-200"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + i * 0.1 }}
              ></motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Floating Stats */}
      <motion.div
        className="absolute -top-6 -left-6 bg-dark-surface border border-dark-border rounded-lg p-3 shadow-lg"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2 }}
      >
        <div className="flex items-center space-x-2">
          <TrendingUp className="w-4 h-4 text-green-400" />
          <div className="text-sm">
            <div className="text-white font-medium">98%</div>
            <div className="text-gray-400 text-xs">Engagement</div>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="absolute -bottom-6 -right-6 bg-dark-surface border border-dark-border rounded-lg p-3 shadow-lg"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4 }}
      >
        <div className="flex items-center space-x-2">
          <Clock className="w-4 h-4 text-blue-400" />
          <div className="text-sm">
            <div className="text-white font-medium">5 min</div>
            <div className="text-gray-400 text-xs">Time Saved</div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}