import React, { useState } from 'react'
import { Select } from '../ui'
import { ArrowDownUp } from 'lucide-react'

export const PickUpDropOff: React.FC = () => {
  const [pickUpLocation, setPickUpLocation] = useState('')
  const [pickUpDate, setPickUpDate] = useState('')
  const [pickUpTime, setPickUpTime] = useState('')
  const [dropOffLocation, setDropOffLocation] = useState('')
  const [dropOffDate, setDropOffDate] = useState('')
  const [dropOffTime, setDropOffTime] = useState('')

  const handleSwap = () => {
    // Swap pick-up and drop-off values
    const tempLocation = pickUpLocation
    const tempDate = pickUpDate
    const tempTime = pickUpTime

    setPickUpLocation(dropOffLocation)
    setPickUpDate(dropOffDate)
    setPickUpTime(dropOffTime)

    setDropOffLocation(tempLocation)
    setDropOffDate(tempDate)
    setDropOffTime(tempTime)
  }

  const locationOptions = [
    { value: '', label: 'Select your city' },
    { value: 'new-york', label: 'New York' },
    { value: 'los-angeles', label: 'Los Angeles' },
    { value: 'chicago', label: 'Chicago' },
    { value: 'san-francisco', label: 'San Francisco' },
  ]

  const dateOptions = [
    { value: '', label: 'Select your date' },
    { value: '2024-02-20', label: 'Feb 20, 2024' },
    { value: '2024-02-21', label: 'Feb 21, 2024' },
    { value: '2024-02-22', label: 'Feb 22, 2024' },
  ]

  const timeOptions = [
    { value: '', label: 'Select your time' },
    { value: '09:00', label: '09:00 AM' },
    { value: '10:00', label: '10:00 AM' },
    { value: '11:00', label: '11:00 AM' },
    { value: '12:00', label: '12:00 PM' },
  ]

  return (
    <div className="flex flex-col md:flex-row gap-6 md:gap-11 items-center relative">
      {/* Pick-Up Card */}
      <div className="flex-1 w-full bg-white rounded-[10px] p-6">
        <div className="flex items-center gap-2 mb-6">
          <input
            type="radio"
            id="pick-up"
            name="rental-type"
            defaultChecked
            className="w-4 h-4 accent-primary-500"
          />
          <label htmlFor="pick-up" className="text-secondary-500 font-semibold text-base">
            Pick - Up
          </label>
        </div>
        <div className="flex flex-col md:flex-row gap-6 md:gap-6">
          <div className="flex-1">
            <Select
              label="Locations"
              options={locationOptions}
              value={pickUpLocation}
              onChange={(e) => setPickUpLocation(e.target.value)}
            />
          </div>
          <div className="flex-1">
            <Select
              label="Date"
              options={dateOptions}
              value={pickUpDate}
              onChange={(e) => setPickUpDate(e.target.value)}
            />
          </div>
          <div className="flex-1">
            <Select
              label="Time"
              options={timeOptions}
              value={pickUpTime}
              onChange={(e) => setPickUpTime(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Swap Button */}
      <button
        onClick={handleSwap}
        className="absolute left-1/2 top-1/2 md:relative md:left-0 md:top-0 -translate-x-1/2 -translate-y-1/2 md:translate-x-0 md:translate-y-0 z-10 bg-primary-500 hover:bg-primary-500/90 p-[18px] rounded-[10px] shadow-lg transition-all hover:scale-105 active:scale-95"
      >
        <ArrowDownUp className="w-6 h-6 text-white" />
      </button>

      {/* Drop-Off Card */}
      <div className="flex-1 w-full bg-white rounded-[10px] p-6">
        <div className="flex items-center gap-2 mb-6">
          <input
            type="radio"
            id="drop-off"
            name="rental-type"
            className="w-4 h-4 accent-primary-500"
          />
          <label htmlFor="drop-off" className="text-secondary-500 font-semibold text-base">
            Drop - Off
          </label>
        </div>
        <div className="flex flex-col md:flex-row gap-6 md:gap-6">
          <div className="flex-1">
            <Select
              label="Locations"
              options={locationOptions}
              value={dropOffLocation}
              onChange={(e) => setDropOffLocation(e.target.value)}
            />
          </div>
          <div className="flex-1">
            <Select
              label="Date"
              options={dateOptions}
              value={dropOffDate}
              onChange={(e) => setDropOffDate(e.target.value)}
            />
          </div>
          <div className="flex-1">
            <Select
              label="Time"
              options={timeOptions}
              value={dropOffTime}
              onChange={(e) => setDropOffTime(e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
