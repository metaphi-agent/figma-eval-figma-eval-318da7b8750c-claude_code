export interface Car {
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
  rating?: number
  reviewCount?: number
  description?: string
}

export const carsData: Car[] = [
  {
    id: '1',
    name: 'Koenigsegg',
    type: 'Sport',
    image: './assets/images/car-placeholder.svg',
    fuelCapacity: '90L',
    transmission: 'Manual',
    capacity: '2 People',
    price: 99.00,
    isFavorite: true,
    rating: 4.5,
    reviewCount: 440,
    description: 'NISMO has become the embodiment of Nissan\'s outstanding performance, inspired by the most unforgiving proving ground, the "race track".',
  },
  {
    id: '2',
    name: 'Nissan GT - R',
    type: 'Sport',
    image: './assets/images/car-placeholder.svg',
    fuelCapacity: '80L',
    transmission: 'Manual',
    capacity: '2 People',
    price: 80.00,
    originalPrice: 100.00,
    isFavorite: false,
    rating: 4.8,
    reviewCount: 440,
    description: 'Sports car with the best design and acceleration.',
  },
  {
    id: '3',
    name: 'Rolls - Royce',
    type: 'Sedan',
    image: './assets/images/car-placeholder.svg',
    fuelCapacity: '70L',
    transmission: 'Manual',
    capacity: '4 People',
    price: 96.00,
    isFavorite: true,
  },
  {
    id: '4',
    name: 'All New Rush',
    type: 'SUV',
    image: './assets/images/car-placeholder.svg',
    fuelCapacity: '70L',
    transmission: 'Manual',
    capacity: '6 People',
    price: 72.00,
    originalPrice: 80.00,
    isFavorite: false,
  },
  {
    id: '5',
    name: 'CR - V',
    type: 'SUV',
    image: './assets/images/car-placeholder.svg',
    fuelCapacity: '80L',
    transmission: 'Manual',
    capacity: '6 People',
    price: 80.00,
    isFavorite: true,
  },
  {
    id: '6',
    name: 'All New Terios',
    type: 'SUV',
    image: './assets/images/car-placeholder.svg',
    fuelCapacity: '90L',
    transmission: 'Manual',
    capacity: '6 People',
    price: 74.00,
    isFavorite: false,
  },
  {
    id: '7',
    name: 'MG ZX Excite',
    type: 'Hatchback',
    image: './assets/images/car-placeholder.svg',
    fuelCapacity: '70L',
    transmission: 'Electric',
    capacity: '4 People',
    price: 76.00,
    originalPrice: 80.00,
    isFavorite: true,
  },
  {
    id: '8',
    name: 'New MG ZS',
    type: 'SUV',
    image: './assets/images/car-placeholder.svg',
    fuelCapacity: '80L',
    transmission: 'Manual',
    capacity: '6 People',
    price: 80.00,
    isFavorite: false,
  },
  {
    id: '9',
    name: 'MG ZX Excite',
    type: 'Hatchback',
    image: './assets/images/car-placeholder.svg',
    fuelCapacity: '90L',
    transmission: 'Electric',
    capacity: '4 People',
    price: 74.00,
    isFavorite: false,
  },
  {
    id: '10',
    name: 'New MG ZS',
    type: 'SUV',
    image: './assets/images/car-placeholder.svg',
    fuelCapacity: '80L',
    transmission: 'Manual',
    capacity: '6 People',
    price: 80.00,
    isFavorite: true,
  },
]
