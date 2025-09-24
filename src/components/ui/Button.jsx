import React from 'react'
import { motion } from 'framer-motion'

const variants = {
  primary: 'bg-primary hover:bg-primary/90 text-white border-primary',
  secondary: 'bg-accent hover:bg-accent/90 text-white border-accent',
  outline: 'bg-transparent hover:bg-white/5 text-white border-dark-border hover:border-gray-500',
  destructive: 'bg-red-600 hover:bg-red-700 text-white border-red-600'
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base'
}

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  disabled = false,
  className = '',
  onClick,
  ...props 
}) {
  return (
    <motion.button
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      className={`
        inline-flex items-center justify-center rounded-lg border font-medium transition-colors duration-200
        focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-dark-bg
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.button>
  )
}