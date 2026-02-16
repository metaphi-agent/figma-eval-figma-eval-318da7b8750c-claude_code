import React from 'react'
import clsx from 'clsx'

interface CardProps {
  children: React.ReactNode
  padding?: 'sm' | 'md' | 'lg'
  hoverable?: boolean
  className?: string
}

export const Card: React.FC<CardProps> = ({
  children,
  padding = 'md',
  hoverable = false,
  className,
}) => {
  return (
    <div
      className={clsx(
        'bg-white rounded-[10px] shadow-sm transition-all duration-200',
        {
          'p-4': padding === 'sm',
          'p-6': padding === 'md',
          'p-8': padding === 'lg',
          'hover:shadow-md hover:scale-[1.02] cursor-pointer': hoverable,
        },
        className
      )}
    >
      {children}
    </div>
  )
}
