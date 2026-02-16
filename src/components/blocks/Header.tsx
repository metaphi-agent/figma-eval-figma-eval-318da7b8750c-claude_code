import React, { useState } from 'react'
import { Search, Heart, Bell, Settings } from 'lucide-react'
import { Link } from 'react-router-dom'

export const Header: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-secondary-300/20">
      <div className="max-w-[1440px] mx-auto px-8 md:px-16 py-6 md:py-8">
        <div className="flex items-center justify-between gap-4 md:gap-8">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <h1 className="text-primary-500 text-2xl md:text-3xl font-bold">MORENT</h1>
          </Link>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-[492px] relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-300" />
            <input
              type="text"
              placeholder="Search something here"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full border border-secondary-300/20 bg-background outline-none focus:border-primary-500 transition-colors text-sm"
            />
            <button className="absolute right-4 top-1/2 -translate-y-1/2">
              <svg className="w-5 h-5 text-secondary-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-3 md:gap-5">
            <button className="p-2 rounded-full border border-secondary-300/20 hover:bg-background transition-colors">
              <Heart className="w-5 h-5 md:w-6 md:h-6 text-secondary-300" />
            </button>
            <button className="relative p-2 rounded-full border border-secondary-300/20 hover:bg-background transition-colors">
              <Bell className="w-5 h-5 md:w-6 md:h-6 text-secondary-300" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-error rounded-full border-2 border-white" />
            </button>
            <button className="p-2 rounded-full border border-secondary-300/20 hover:bg-background transition-colors">
              <Settings className="w-5 h-5 md:w-6 md:h-6 text-secondary-300" />
            </button>
            <button className="w-8 h-8 md:w-10 md:h-10 rounded-full overflow-hidden border border-secondary-300/20">
              <div className="w-full h-full bg-gradient-to-br from-primary-500 to-information-500" />
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden mt-4 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-300" />
          <input
            type="text"
            placeholder="Search something here"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-full border border-secondary-300/20 bg-background outline-none focus:border-primary-500 transition-colors text-sm"
          />
        </div>
      </div>
    </header>
  )
}
