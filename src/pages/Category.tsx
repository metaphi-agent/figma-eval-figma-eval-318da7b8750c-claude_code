import React from 'react'
import { useNavigate } from 'react-router-dom'
import { CarCard, FilterSidebar, PickUpDropOff } from '../components/blocks'
import { Button } from '../components/ui'
import { carsData } from '../data/cars'

export const Category: React.FC = () => {
  const navigate = useNavigate()

  const handleRent = (id: string) => {
    navigate(`/detail?id=${id}`)
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Pick-Up / Drop-Off Section */}
      <section className="max-w-[1440px] mx-auto w-full px-6 md:px-16 py-8">
        <PickUpDropOff />
      </section>

      {/* Main Content */}
      <section className="max-w-[1440px] mx-auto w-full px-6 md:px-16 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full md:w-auto flex-shrink-0">
            <FilterSidebar />
          </div>

          {/* Car Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {carsData.map((car) => (
                <CarCard key={car.id} {...car} onRent={handleRent} />
              ))}
            </div>

            {/* Show More Button */}
            <div className="flex justify-between items-center mt-16">
              <Button variant="primary" size="md">
                Show more car
              </Button>
              <span className="text-secondary-300 text-sm">120 Car</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
