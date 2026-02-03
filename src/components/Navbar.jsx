import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <nav className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-bold text-lg">M</span>
              </div>
              <span className="text-white font-bold text-xl tracking-tight">MovieBook</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-white hover:text-blue-200 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                isActive('/') ? 'bg-white bg-opacity-20' : ''
              }`}
            >
              Home
            </Link>
            <Link
              to="/movies"
              className={`text-white hover:text-blue-200 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                isActive('/movies') ? 'bg-white bg-opacity-20' : ''
              }`}
            >
              Movies
            </Link>
            <Link
              to="/booking"
              className={`text-white hover:text-blue-200 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                isActive('/booking') ? 'bg-white bg-opacity-20' : ''
              }`}
            >
              My Bookings
            </Link>
            <div className="flex items-center space-x-4 ml-8">
              <Link
                to="/login"
                className="text-white hover:text-blue-200 px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="bg-white text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 shadow-md"
              >
                Sign Up
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button className="text-white hover:text-blue-200 p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}