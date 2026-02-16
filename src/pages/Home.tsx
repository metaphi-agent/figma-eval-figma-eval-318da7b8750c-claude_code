import React from 'react'
import { useNavigate } from 'react-router-dom'
import { CarCard, HeroCard, PickUpDropOff } from '../components/blocks'
import { Button } from '../components/ui'
import { carsData } from '../data/cars'

export const Home: React.FC = () => {
  const navigate = useNavigate()

  const popularCars = carsData.slice(0, 4)
  const recommendedCars = carsData.slice(4, 12)

  const handleRent = (id: string) => {
    navigate(`/detail?id=${id}`)
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="max-w-[1440px] mx-auto w-full px-6 md:px-16 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <HeroCard
            title="The Best Platform for Car Rental"
            description="Ease of doing a car rental safely and reliably. Of course at a low price."
            buttonText="Rental Car"
            carImage="./assets/images/car-placeholder.svg"
            backgroundColor="lightBlue"
          />
          <HeroCard
            title="Easy way to rent a car at a low price"
            description="Providing cheap car rental services and safe and comfortable facilities."
            buttonText="Rental Car"
            carImage="./assets/images/car-placeholder.svg"
            backgroundColor="blue"
          />
        </div>
      </section>

      {/* Pick-Up / Drop-Off Section */}
      <section className="max-w-[1440px] mx-auto w-full px-6 md:px-16 py-8">
        <PickUpDropOff />
      </section>

      {/* Popular Cars */}
      <section className="max-w-[1440px] mx-auto w-full px-6 md:px-16 py-8">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-secondary-300 text-base font-semibold">Popular Car</h2>
          <button
            onClick={() => navigate('/category')}
            className="text-primary-500 text-base font-semibold hover:underline"
          >
            View All
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {popularCars.map((car) => (
            <CarCard key={car.id} {...car} onRent={handleRent} />
          ))}
        </div>
      </section>

      {/* Recommendation Cars */}
      <section className="max-w-[1440px] mx-auto w-full px-6 md:px-16 py-8">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-secondary-300 text-base font-semibold">Recommendation Car</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {recommendedCars.map((car) => (
            <CarCard key={car.id} {...car} onRent={handleRent} />
          ))}
        </div>
      </section>

      {/* Show More Button */}
      <section className="max-w-[1440px] mx-auto w-full px-6 md:px-16 py-8 flex justify-between items-center">
        <Button variant="primary" size="md" onClick={() => navigate('/category')}>
          Show more car
        </Button>
        <span className="text-secondary-300 text-sm">120 Car</span>
      </section>
    </div>
  )
}
