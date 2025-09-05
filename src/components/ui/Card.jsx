import { forwardRef } from 'react'

const Card = forwardRef(({ 
  children, 
  variant = 'default', 
  className = '',
  ...props 
}, ref) => {
  const baseClasses = 'bg-surface rounded-lg border border-gray-200'
  
  const variants = {
    default: 'shadow-card',
    elevated: 'shadow-modal',
  }
  
  return (
    <div
      ref={ref}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
})

Card.displayName = 'Card'

export default Card