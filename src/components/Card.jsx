import React from 'react';

const Card = ({ 
  children, 
  className = '', 
  variant = 'default',
  padding = 'default',
  hover = false,
  glass = false,
  ...props 
}) => {
  const baseClasses = 'rounded-xl transition-all duration-300';
  
  const variants = {
    default: 'bg-white border border-neutral-200 shadow-sm',
    elevated: 'bg-white shadow-lg border border-neutral-100',
    outline: 'bg-transparent border-2 border-neutral-200',
    gradient: 'bg-gradient-to-br from-white to-neutral-50 border border-neutral-200 shadow-sm',
  };
  
  const paddings = {
    none: '',
    sm: 'p-4',
    default: 'p-6',
    lg: 'p-8',
    xl: 'p-10',
  };
  
  const hoverEffects = hover ? 'hover:shadow-xl hover:-translate-y-1 cursor-pointer' : '';
  const glassEffect = glass ? 'glass backdrop-blur-lg' : '';
  
  const variantClasses = variants[variant] || variants.default;
  const paddingClasses = paddings[padding] || paddings.default;
  
  return (
    <div
      className={`${baseClasses} ${variantClasses} ${paddingClasses} ${hoverEffects} ${glassEffect} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;