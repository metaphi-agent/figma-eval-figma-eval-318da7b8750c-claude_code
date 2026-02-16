import React from 'react'
import { Button } from '../ui'

interface HeroCardProps {
  title: string
  description: string
  buttonText: string
  carImage: string
  backgroundColor: 'blue' | 'lightBlue'
}

export const HeroCard: React.FC<HeroCardProps> = ({
  title,
  description,
  buttonText,
  carImage,
  backgroundColor,
}) => {
  const bgColor = backgroundColor === 'blue' ? 'bg-primary-500' : 'bg-information-500'

  return (
    <div className={`${bgColor} rounded-[10px] p-6 flex flex-col gap-5 overflow-hidden relative`}>
      {/* Decorative circles */}
      <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-white/5" />
      <div className="absolute top-20 right-0 w-20 h-20 rounded-full bg-white/5" />

      {/* Content */}
      <div className="relative z-10 max-w-[284px]">
        <h2 className="text-white text-[28px] md:text-[32px] font-semibold leading-tight mb-4">
          {title}
        </h2>
        <p className="text-white text-sm md:text-base leading-relaxed mb-5">
          {description}
        </p>
        <Button variant="primary" size="md" className="bg-information-500 hover:bg-information-500/90">
          {buttonText}
        </Button>
      </div>

      {/* Car Image */}
      <div className="relative z-10 flex justify-center items-center mt-4">
        <img
          src={carImage}
          alt="Car"
          className="w-full max-w-[300px] md:max-w-[350px] h-auto object-contain"
        />
      </div>
    </div>
  )
}
