import React from 'react'
import clsx from 'clsx'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: React.ReactNode
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  icon,
  className,
  ...props
}) => {
  return (
    <div className="flex flex-col gap-3">
      {label && (
        <label className="text-secondary-500 text-base font-semibold">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-300">
            {icon}
          </div>
        )}
        <input
          className={clsx(
            'w-full px-4 py-3 rounded bg-white border outline-none transition-all',
            'placeholder:text-secondary-300',
            {
              'border-secondary-300/40 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20': !error,
              'border-error': error,
              'pl-10': icon,
            },
            className
          )}
          {...props}
        />
      </div>
      {error && (
        <span className="text-error text-sm">{error}</span>
      )}
    </div>
  )
}
