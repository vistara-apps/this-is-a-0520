import React from 'react'
import { motion } from 'framer-motion'
import { Play, Sparkles, Zap, Target } from 'lucide-react'
import Button from './ui/Button'
import VideoPreview from './VideoPreview'

export default function Hero({ onShowPricing }) {
  const features = [
    {
      icon: Zap,
      title: 'Automated Editing',
      description: 'AI handles color correction, pacing, transitions, and music sync automatically'
    },
    {
      icon: Sparkles,
      title: 'Professional Polish',
      description: 'Apply engagement-driving styles learned from millions of successful videos'
    },
    {
      icon: Target,
      title: 'Smart Thumbnails',
      description: 'Generate eye-catching thumbnails designed to boost click-through rates'
    }
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-16">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Transform raw footage into{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              polished videos
            </span>{' '}
            effortlessly
          </h1>
          
          <p className="text-lg text-gray-300 mb-8 leading-relaxed">
            Our AI-powered video editor automatically handles the entire post-production process, 
            from color correction to engagement optimization, saving creators hours of editing time.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button 
              size="lg"
              onClick={onShowPricing}
              className="flex items-center justify-center space-x-2"
            >
              <Play className="w-5 h-5" />
              <span>Start Creating</span>
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}
            >
              Learn More
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6" id="features">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Column */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <VideoPreview />
        </motion.div>
      </div>
    </div>
  )
}