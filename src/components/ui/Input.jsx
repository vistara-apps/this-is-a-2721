import { forwardRef } from 'react'
import TextareaAutosize from 'react-textarea-autosize'

const Input = forwardRef(({ 
  variant = 'default',
  label,
  error,
  className = '',
  ...props 
}, ref) => {
  const baseClasses = 'w-full px-3 py-2 border border-gray-300 rounded-lg bg-surface text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors'
  
  const variants = {
    default: '',
    textarea: 'resize-none',
  }
  
  const Component = variant === 'textarea' ? TextareaAutosize : 'input'
  
  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-text-primary">
          {label}
        </label>
      )}
      
      <Component
        ref={ref}
        className={`${baseClasses} ${variants[variant]} ${error ? 'border-red-500 focus:ring-red-500' : ''} ${className}`}
        {...(variant === 'textarea' ? { minRows: 3, maxRows: 10 } : {})}
        {...props}
      />
      
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  )
})

Input.displayName = 'Input'

export default Input