import React from 'react';
import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

const variants = {
  primary: "bg-primary text-white hover:bg-primary-dark shadow-lg shadow-primary/25 border border-transparent",
  secondary: "bg-surface text-white hover:bg-surface2 border border-white/10",
  outline: "bg-transparent text-white border border-white/20 hover:border-white/40 hover:bg-white/5",
  ghost: "bg-transparent text-gray-300 hover:text-white hover:bg-white/5 border border-transparent"
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm md:text-base",
  lg: "px-8 py-4 text-base md:text-lg font-medium",
};

const Button = React.forwardRef(({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  children, 
  ...props 
}, ref) => {
  return (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center rounded-lg transition-all duration-300 ease-out active:scale-95",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
});

Button.displayName = 'Button';
export default Button;
