import React from 'react'
import { motion } from 'framer-motion'
import { X, Check, Star, Zap, Users } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import Button from './ui/Button'

export default function PricingModal({ onClose }) {
  const { login } = useAuth()

  const plans = [
    {
      name: 'Creator',
      price: 29,
      icon: Star,
      description: 'Perfect for individual creators',
      features: [
        '10 videos per month',
        'AI-powered editing',
        'Smart thumbnails',
        'Basic style templates',
        'HD export quality',
        'Email support'
      ],
      popular: false
    },
    {
      name: 'Pro',
      price: 149,
      icon: Zap,
      description: 'For serious content creators',
      features: [
        '50 videos per month',
        'Advanced AI editing',
        'Custom style training',
        'Priority processing',
        '4K export quality',
        'Custom branding',
        'Priority support'
      ],
      popular: true
    },
    {
      name: 'Team',
      price: 499,
      icon: Users,
      description: 'For agencies and teams',
      features: [
        'Unlimited videos',
        'Team collaboration',
        'Brand style consistency',
        'Analytics dashboard',
        'API access',
        'Custom integrations',
        'Dedicated support'
      ],
      popular: false
    }
  ]

  const handleSelectPlan = (plan) => {
    // Simulate account creation and subscription
    login(`user@example.com`, plan.name)
    onClose()
  }

  return (
    <motion.div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-dark-surface border border-dark-border rounded-xl p-6 max-w-5xl w-full max-h-[90vh] overflow-y-auto"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-between mb-4">
            <div></div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors duration-200"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Choose Your Plan</h2>
          <p className="text-gray-400">Start transforming your videos with AI-powered editing</p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`relative bg-dark-bg border-2 rounded-xl p-6 ${
                plan.popular ? 'border-primary' : 'border-dark-border'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4 ${
                  plan.popular ? 'bg-primary' : 'bg-gray-700'
                }`}>
                  <plan.icon className={`w-6 h-6 ${plan.popular ? 'text-white' : 'text-gray-300'}`} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center">
                  <span className="text-3xl font-bold text-white">${plan.price}</span>
                  <span className="text-gray-400 ml-1">/month</span>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center space-x-3">
                    <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.popular ? 'primary' : 'outline'}
                className="w-full"
                onClick={() => handleSelectPlan(plan)}
              >
                Get Started
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 pt-6 border-t border-dark-border">
          <p className="text-gray-400 text-sm">
            All plans include a 7-day free trial. Cancel anytime.
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}