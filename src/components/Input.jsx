import React, { forwardRef } from 'react';

const Input = forwardRef(({ 
  label,
  error,
  helper,
  className = '',
  variant = 'default',
  size = 'md',
  icon,
  type = 'text',
  ...props 
}, ref) => {
  const baseClasses = 'w-full rounded-lg border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1';
  
  const variants = {
    default: 'border-neutral-300 bg-white focus:border-primary-500 focus:ring-primary-500 text-neutral-900 placeholder-neutral-400',
    filled: 'border-transparent bg-neutral-100 focus:bg-white focus:border-primary-500 focus:ring-primary-500 text-neutral-900 placeholder-neutral-500',
    glass: 'border-white/20 bg-white/10 backdrop-blur-sm focus:border-white/40 focus:ring-white/25 text-white placeholder-white/60',
  };
  
  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-3 text-base',
    lg: 'px-5 py-4 text-lg',
  };
  
  const variantClasses = variants[variant] || variants.default;
  const sizeClasses = sizes[size] || sizes.md;
  const errorClasses = error ? 'border-red-400 focus:border-red-500 focus:ring-red-500' : '';
  const iconPadding = icon ? 'pl-12' : '';
  
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-neutral-700 mb-2">
          {label}
        </label>
      )}
      
      <div className="relative">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <div className="text-neutral-400">
              {icon}
            </div>
          </div>
        )}
        
        <input
          ref={ref}
          type={type}
          className={`${baseClasses} ${variantClasses} ${sizeClasses} ${errorClasses} ${iconPadding} ${className}`}
          {...props}
        />
      </div>
      
      {error && (
        <p className="mt-2 text-sm text-red-600">{error}</p>
      )}
      
      {helper && !error && (
        <p className="mt-2 text-sm text-neutral-500">{helper}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;