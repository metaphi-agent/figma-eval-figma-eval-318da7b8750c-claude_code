import React, { useState } from 'react'
import { Heart, Fuel, Users } from 'lucide-react'
import { Button, Card } from '../ui'

interface CarCardProps {
  id: string
  name: string
  type: string
  image: string
  fuelCapacity: string
  transmission: string
  capacity: string
  price: number
  originalPrice?: number
  isFavorite?: boolean
  onRent: (id: string) => void
}

export const CarCard: React.FC<CarCardProps> = ({
  id,
  name,
  type,
  image,
  fuelCapacity,
  transmission,
  capacity,
  price,
  originalPrice,
  isFavorite: initialFavorite = false,
  onRent,
}) => {
  const [isFavorite, setIsFavorite] = useState(initialFavorite)

  const handleFavoriteToggle = () => {
    setIsFavorite(!isFavorite)
  }

  return (
    <Card padding="md" hoverable={false}>
      <div className="flex flex-col gap-8">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-secondary-500 text-xl font-bold">{name}</h3>
            <p className="text-secondary-300 text-sm font-medium">{type}</p>
          </div>
          <button
            onClick={handleFavoriteToggle}
            className="transition-transform hover:scale-110 active:scale-95"
          >
            <Heart
              className={`w-6 h-6 ${
                isFavorite ? 'fill-error text-error' : 'text-secondary-300'
              }`}
            />
          </button>
        </div>

        {/* Car Image */}
        <div className="flex justify-center items-center h-[180px] relative">
          <img
            src={image}
            alt={name}
            loading="lazy"
            className="w-full h-full object-contain"
          />
        </div>

        {/* Specs */}
        <div className="flex items-center gap-4 text-secondary-300 text-sm">
          <div className="flex items-center gap-1.5">
            <Fuel className="w-5 h-5" />
            <span>{fuelCapacity}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
            <span>{transmission}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="w-5 h-5" />
            <span>{capacity}</span>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="flex justify-between items-center">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-secondary-500 text-xl font-bold">
                ${price.toFixed(2)}
              </span>
              <span className="text-secondary-300 text-sm">/ day</span>
            </div>
            {originalPrice && (
              <span className="text-secondary-300 text-sm line-through">
                ${originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          <Button variant="primary" size="md" onClick={() => onRent(id)}>
            Rent Now
          </Button>
        </div>
      </div>
    </Card>
  )
}
