import React, { useState } from 'react'

interface FilterSidebarProps {
  onFilterChange?: (filters: any) => void
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({ onFilterChange }) => {
  const [selectedTypes, setSelectedTypes] = useState<string[]>(['Sport', '2 Person', '8 or More'])
  const [maxPrice, setMaxPrice] = useState(100)

  const carTypes = [
    { label: 'Sport', count: 10 },
    { label: 'SUV', count: 12 },
    { label: 'MPV', count: 16 },
    { label: 'Sedan', count: 20 },
    { label: 'Coupe', count: 14 },
    { label: 'Hatchback', count: 14 },
  ]

  const capacities = [
    { label: '2 Person', count: 10 },
    { label: '4 Person', count: 14 },
    { label: '6 Person', count: 12 },
    { label: '8 or More', count: 16 },
  ]

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    )
  }

  return (
    <aside className="w-full md:w-[360px] bg-white rounded-[10px] p-8 space-y-8">
      {/* TYPE */}
      <div>
        <h3 className="text-secondary-300 text-xs font-semibold uppercase tracking-wider mb-6">
          TYPE
        </h3>
        <div className="space-y-5">
          {carTypes.map((type) => (
            <label key={type.label} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedTypes.includes(type.label)}
                onChange={() => toggleType(type.label)}
                className="w-5 h-5 accent-primary-500 cursor-pointer"
              />
              <span className="flex-1 text-secondary-400 text-xl font-semibold group-hover:text-primary-500 transition-colors">
                {type.label}
              </span>
              <span className="text-secondary-300 text-xl">({type.count})</span>
            </label>
          ))}
        </div>
      </div>

      {/* CAPACITY */}
      <div>
        <h3 className="text-secondary-300 text-xs font-semibold uppercase tracking-wider mb-6">
          CAPACITY
        </h3>
        <div className="space-y-5">
          {capacities.map((capacity) => (
            <label key={capacity.label} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedTypes.includes(capacity.label)}
                onChange={() => toggleType(capacity.label)}
                className="w-5 h-5 accent-primary-500 cursor-pointer"
              />
              <span className="flex-1 text-secondary-400 text-xl font-semibold group-hover:text-primary-500 transition-colors">
                {capacity.label}
              </span>
              <span className="text-secondary-300 text-xl">({capacity.count})</span>
            </label>
          ))}
        </div>
      </div>

      {/* PRICE */}
      <div>
        <h3 className="text-secondary-300 text-xs font-semibold uppercase tracking-wider mb-6">
          PRICE
        </h3>
        <input
          type="range"
          min="0"
          max="100"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full h-3 bg-secondary-300/20 rounded-full appearance-none cursor-pointer
                     [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
                     [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary-500
                     [&::-webkit-slider-thumb]:cursor-pointer
                     [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5
                     [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-primary-500
                     [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
        />
        <p className="text-secondary-400 text-xl font-semibold mt-4">
          Max. ${maxPrice.toFixed(2)}
        </p>
      </div>
    </aside>
  )
}
