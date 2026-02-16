import React from 'react'
import clsx from 'clsx'
import { ChevronDown } from 'lucide-react'

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  options: Array<{ value: string; label: string }>
}

export const Select: React.FC<SelectProps> = ({
  label,
  error,
  options,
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
        <select
          className={clsx(
            'w-full px-4 py-3 rounded bg-white border outline-none appearance-none cursor-pointer transition-all',
            'text-secondary-500',
            {
              'border-secondary-300/40 hover:bg-background focus:border-primary-500': !error,
              'border-error': error,
            },
            className
          )}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-300 pointer-events-none" />
      </div>
      {error && (
        <span className="text-error text-sm">{error}</span>
      )}
    </div>
  )
}
