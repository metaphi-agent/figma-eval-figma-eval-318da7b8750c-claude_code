import React, { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Star, Heart } from 'lucide-react'
import { CarCard, FilterSidebar } from '../components/blocks'
import { Button } from '../components/ui'
import { carsData } from '../data/cars'

export const Detail: React.FC = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const carId = searchParams.get('id') || '2'

  const car = carsData.find((c) => c.id === carId) || carsData[1]
  const [isFavorite, setIsFavorite] = useState(car.isFavorite || false)

  const recentCars = carsData.slice(0, 3)
  const recommendedCars = carsData.slice(3, 6)

  const handleRent = () => {
    navigate('/payment')
  }

  return (
    <div className="min-h-screen flex flex-col">
      <section className="max-w-[1440px] mx-auto w-full px-6 md:px-16 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full md:w-auto flex-shrink-0">
            <FilterSidebar />
          </div>

          {/* Main Content */}
          <div className="flex-1 space-y-8">
            {/* Hero Section */}
            <div className="bg-information-500 rounded-[10px] p-6 relative overflow-hidden">
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col justify-between">
                  <div>
                    <h1 className="text-white text-3xl font-bold mb-4">{car.name}</h1>
                    <p className="text-white text-base leading-relaxed mb-6">
                      {car.description || 'Sports car with the best design and acceleration'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-5 h-5 ${
                            star <= (car.rating || 4)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-white/40'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-white text-sm">
                      {car.reviewCount || 440}+ Reviewer
                    </span>
                  </div>
                </div>
                <div className="flex justify-center items-center">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-full max-w-[400px] h-auto object-contain"
                  />
                </div>
              </div>
              <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/5" />
              <div className="absolute top-20 right-0 w-24 h-24 rounded-full bg-white/5" />
            </div>

            {/* Image Gallery */}
            <div className="grid grid-cols-3 gap-6">
              <div className="bg-primary-500 rounded-[10px] p-4 flex justify-center items-center aspect-square">
                <img
                  src={car.image}
                  alt={`${car.name} view 1`}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="bg-white rounded-[10px] p-4 flex justify-center items-center aspect-square">
                <img
                  src={car.image}
                  alt={`${car.name} interior`}
                  className="w-full h-full object-contain opacity-60"
                />
              </div>
              <div className="bg-white rounded-[10px] p-4 flex justify-center items-center aspect-square">
                <img
                  src={car.image}
                  alt={`${car.name} seats`}
                  className="w-full h-full object-contain opacity-60"
                />
              </div>
            </div>

            {/* Car Details */}
            <div className="bg-white rounded-[10px] p-6">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h2 className="text-secondary-500 text-2xl font-bold mb-2">{car.name}</h2>
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= (car.rating || 4)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-secondary-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-secondary-400 text-sm">
                      {car.reviewCount || 440}+ Reviewer
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="transition-transform hover:scale-110 active:scale-95"
                >
                  <Heart
                    className={`w-6 h-6 ${
                      isFavorite ? 'fill-error text-error' : 'text-secondary-300'
                    }`}
                  />
                </button>
              </div>

              <p className="text-secondary-400 text-base leading-relaxed mb-8">
                {car.description || 'NISMO has become the embodiment of Nissan\'s outstanding performance, inspired by the most unforgiving proving ground, the "race track".'}
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="flex justify-between items-center">
                  <span className="text-secondary-400 text-lg">Type Car</span>
                  <span className="text-secondary-500 text-lg font-semibold">{car.type}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-secondary-400 text-lg">Capacity</span>
                  <span className="text-secondary-500 text-lg font-semibold">{car.capacity}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-secondary-400 text-lg">Steering</span>
                  <span className="text-secondary-500 text-lg font-semibold">{car.transmission}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-secondary-400 text-lg">Gasoline</span>
                  <span className="text-secondary-500 text-lg font-semibold">{car.fuelCapacity}</span>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-secondary-500 text-2xl font-bold">
                      ${car.price.toFixed(2)}
                    </span>
                    <span className="text-secondary-300 text-base">/ days</span>
                  </div>
                  {car.originalPrice && (
                    <span className="text-secondary-300 text-base line-through">
                      ${car.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>
                <Button variant="primary" size="lg" onClick={handleRent}>
                  Rent Now
                </Button>
              </div>
            </div>

            {/* Reviews Section */}
            <div className="bg-white rounded-[10px] p-6">
              <div className="flex items-center gap-3 mb-6">
                <h3 className="text-secondary-500 text-xl font-semibold">Reviews</h3>
                <span className="bg-primary-500 text-white text-sm font-bold px-3 py-1 rounded">
                  13
                </span>
              </div>

              <div className="space-y-6">
                {/* Review 1 */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-information-500 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="text-secondary-500 text-lg font-bold">Alex Stanton</h4>
                        <p className="text-secondary-300 text-sm">CEO at Bukalapak</p>
                      </div>
                      <div className="text-right">
                        <p className="text-secondary-300 text-sm mb-1">21 July 2022</p>
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-4 h-4 ${
                                star <= 4 ? 'fill-yellow-400 text-yellow-400' : 'text-secondary-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-secondary-400 text-sm leading-relaxed">
                      We are very happy with the service from the MORENT App. Morent has a low price and also a large variety of cars with good and comfortable facilities. In addition, the service provided by the officers is also very friendly and very polite.
                    </p>
                  </div>
                </div>

                {/* Review 2 */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="text-secondary-500 text-lg font-bold">Skylar Dias</h4>
                        <p className="text-secondary-300 text-sm">CEO at Amazon</p>
                      </div>
                      <div className="text-right">
                        <p className="text-secondary-300 text-sm mb-1">20 July 2022</p>
                        <div className="flex">
                          {[1, 2, 3, 4].map((star) => (
                            <Star
                              key={star}
                              className="w-4 h-4 fill-yellow-400 text-yellow-400"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-secondary-400 text-sm leading-relaxed">
                      We are greatly helped by the services of the MORENT Application. Morent has low prices and also a wide variety of cars with good and comfortable facilities. In addition, the service provided by the officers is also very friendly and very polite.
                    </p>
                  </div>
                </div>

                <button className="w-full text-center py-3 text-secondary-300 text-base font-semibold hover:text-primary-500 transition-colors">
                  Show All
                </button>
              </div>
            </div>

            {/* Recent Cars */}
            <div>
              <div className="flex justify-between items-center mb-5">
                <h2 className="text-secondary-300 text-base font-semibold">Recent Car</h2>
                <button className="text-primary-500 text-base font-semibold hover:underline">
                  View All
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {recentCars.map((c) => (
                  <CarCard key={c.id} {...c} onRent={() => navigate(`/detail?id=${c.id}`)} />
                ))}
              </div>
            </div>

            {/* Recommendation Cars */}
            <div>
              <div className="flex justify-between items-center mb-5">
                <h2 className="text-secondary-300 text-base font-semibold">Recommendation Car</h2>
                <button className="text-primary-500 text-base font-semibold hover:underline">
                  View All
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {recommendedCars.map((c) => (
                  <CarCard key={c.id} {...c} onRent={() => navigate(`/detail?id=${c.id}`)} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
