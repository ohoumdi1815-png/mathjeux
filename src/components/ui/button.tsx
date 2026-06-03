import type { ReactNode, ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
}

export function Button({ variant = 'primary', size = 'md', children, className = '', ...props }: ButtonProps) {
  const base = 'inline-flex items-center justify-center rounded-2xl font-bold transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed select-none'
  const variants = {
    primary: 'bg-gradient-to-r from-sky-400 to-pink-400 text-white shadow-lg shadow-sky-200 hover:shadow-xl hover:shadow-pink-200 hover:-translate-y-0.5',
    secondary: 'bg-gradient-to-r from-sky-300 to-blue-400 text-white shadow-lg shadow-sky-200 hover:shadow-xl hover:-translate-y-0.5',
    outline: 'border-2 border-sky-200 text-sky-600 hover:bg-sky-50 shadow-none',
    ghost: 'text-slate-500 hover:bg-sky-50 hover:text-sky-600 shadow-none',
  }
  const sizes = {
    sm: 'h-9 px-4 text-sm',
    md: 'h-11 px-6 text-base',
    lg: 'h-14 px-8 text-lg',
  }
  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  )
}
