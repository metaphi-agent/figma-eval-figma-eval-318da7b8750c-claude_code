import React from 'react'
import { Link } from 'react-router-dom'

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white mt-auto">
      <div className="max-w-[1440px] mx-auto px-8 md:px-[60px] py-12 md:py-20">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-16 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/">
              <h2 className="text-primary-500 text-2xl md:text-3xl font-bold mb-4">MORENT</h2>
            </Link>
            <p className="text-secondary-400 text-sm md:text-base">
              Our vision is to provide convenience and help increase your sales business.
            </p>
          </div>

          {/* About */}
          <div>
            <h3 className="text-secondary-500 text-lg md:text-xl font-semibold mb-6 md:mb-8">About</h3>
            <ul className="space-y-4 md:space-y-5">
              <li>
                <Link to="#" className="text-secondary-400 hover:text-primary-500 transition-colors">
                  How it works
                </Link>
              </li>
              <li>
                <Link to="#" className="text-secondary-400 hover:text-primary-500 transition-colors">
                  Featured
                </Link>
              </li>
              <li>
                <Link to="#" className="text-secondary-400 hover:text-primary-500 transition-colors">
                  Partnership
                </Link>
              </li>
              <li>
                <Link to="#" className="text-secondary-400 hover:text-primary-500 transition-colors">
                  Business Relation
                </Link>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-secondary-500 text-lg md:text-xl font-semibold mb-6 md:mb-8">Community</h3>
            <ul className="space-y-4 md:space-y-5">
              <li>
                <Link to="#" className="text-secondary-400 hover:text-primary-500 transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link to="#" className="text-secondary-400 hover:text-primary-500 transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="#" className="text-secondary-400 hover:text-primary-500 transition-colors">
                  Podcast
                </Link>
              </li>
              <li>
                <Link to="#" className="text-secondary-400 hover:text-primary-500 transition-colors">
                  Invite a friend
                </Link>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h3 className="text-secondary-500 text-lg md:text-xl font-semibold mb-6 md:mb-8">Socials</h3>
            <ul className="space-y-4 md:space-y-5">
              <li>
                <a href="#" className="text-secondary-400 hover:text-primary-500 transition-colors">
                  Discord
                </a>
              </li>
              <li>
                <a href="#" className="text-secondary-400 hover:text-primary-500 transition-colors">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="text-secondary-400 hover:text-primary-500 transition-colors">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="text-secondary-400 hover:text-primary-500 transition-colors">
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 md:pt-9 border-t border-secondary-300/20">
          <p className="text-secondary-500 text-sm md:text-base font-semibold">
            ©2022 MORENT. All rights reserved
          </p>
          <div className="flex gap-8 md:gap-[60px]">
            <Link to="#" className="text-secondary-500 text-sm md:text-base font-semibold hover:text-primary-500 transition-colors">
              Privacy & Policy
            </Link>
            <Link to="#" className="text-secondary-500 text-sm md:text-base font-semibold hover:text-primary-500 transition-colors">
              Terms & Condition
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
