import React from 'react'

const variants = {
  default: 'h-10 px-3',
  multiline: 'min-h-[80px] px-3 py-2 resize-y'
}

export default function TextInput({
  variant = 'default',
  className = '',
  rows = 3,
  ...props
}) {
  const Component = variant === 'multiline' ? 'textarea' : 'input'
  
  return (
    <Component
      className={`
        w-full rounded-lg border border-dark-border bg-dark-bg text-white placeholder-gray-500
        focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20
        transition-colors duration-200
        ${variants[variant]}
        ${className}
      `}
      rows={variant === 'multiline' ? rows : undefined}
      type={variant === 'multiline' ? undefined : 'text'}
      {...props}
    />
  )
}