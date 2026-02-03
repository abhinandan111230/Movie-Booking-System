import React, { useState } from 'react'

export default function MyBookings() {
  // Sample booking data - in a real app, this would come from an API
  const [bookings] = useState([
    {
      id: 1,
      movie: "The Dark Knight",
      date: "2024-02-15",
      time: "8:00 PM",
      seats: ["A5", "A6"],
      total: 30,
      status: "confirmed",
      image: "https://images.unsplash.com/photo-1489599735734-79b4d4c4b5c8?w=200&h=300&fit=crop"
    },
    {
      id: 2,
      movie: "Inception",
      date: "2024-02-20",
      time: "7:30 PM",
      seats: ["C3", "C4", "C5"],
      total: 45,
      status: "confirmed",
      image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=200&h=300&fit=crop"
    },
    {
      id: 3,
      movie: "Pulp Fiction",
      date: "2024-02-10",
      time: "9:15 PM",
      seats: ["B7"],
      total: 15,
      status: "cancelled",
      image: "https://images.unsplash.com/photo-1489599735734-79b4d4c4b5c8?w=200&h=300&fit=crop"
    }
  ])

  const [filter, setFilter] = useState('all')

  const filteredBookings = bookings.filter(booking => {
    if (filter === 'all') return true
    return booking.status === filter
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed': return '✅'
      case 'cancelled': return '❌'
      case 'pending': return '⏳'
      default: return '🎫'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              🎫 My Bookings
            </h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Manage your movie tickets and booking history
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter Tabs */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex gap-4 mb-6">
            {['all', 'confirmed', 'pending', 'cancelled'].map(status => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-6 py-2 rounded-lg font-medium capitalize transition-all duration-200 ${
                  filter === status
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl border border-green-200">
              <div className="flex items-center gap-2">
                <span className="text-2xl">✅</span>
                <div>
                  <p className="text-sm text-green-600 font-medium">Confirmed</p>
                  <p className="text-2xl font-bold text-green-800">
                    {bookings.filter(b => b.status === 'confirmed').length}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-4 rounded-xl border border-yellow-200">
              <div className="flex items-center gap-2">
                <span className="text-2xl">⏳</span>
                <div>
                  <p className="text-sm text-yellow-600 font-medium">Pending</p>
                  <p className="text-2xl font-bold text-yellow-800">
                    {bookings.filter(b => b.status === 'pending').length}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-red-100 p-4 rounded-xl border border-red-200">
              <div className="flex items-center gap-2">
                <span className="text-2xl">❌</span>
                <div>
                  <p className="text-sm text-red-600 font-medium">Cancelled</p>
                  <p className="text-2xl font-bold text-red-800">
                    {bookings.filter(b => b.status === 'cancelled').length}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200">
              <div className="flex items-center gap-2">
                <span className="text-2xl">💰</span>
                <div>
                  <p className="text-sm text-blue-600 font-medium">Total Spent</p>
                  <p className="text-2xl font-bold text-blue-800">
                    ${bookings.filter(b => b.status === 'confirmed').reduce((sum, b) => sum + b.total, 0)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bookings List */}
        <div className="space-y-6">
          {filteredBookings.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <div className="text-6xl mb-4">🎭</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No bookings found</h3>
              <p className="text-gray-600 mb-6">You haven't made any bookings yet</p>
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200">
                Browse Movies
              </button>
            </div>
          ) : (
            filteredBookings.map(booking => (
              <div key={booking.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="md:flex">
                  <div className="md:w-1/4">
                    <img
                      src={booking.image}
                      alt={booking.movie}
                      className="w-full h-48 md:h-full object-cover"
                    />
                  </div>
                  <div className="md:w-3/4 p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{booking.movie}</h3>
                        <div className="flex items-center gap-4 text-gray-600 mb-2">
                          <span>📅 {booking.date}</span>
                          <span>🕐 {booking.time}</span>
                        </div>
                        <div className="flex items-center gap-2 mb-3">
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(booking.status)}`}>
                            {getStatusIcon(booking.status)} {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-3xl font-bold text-gray-900 mb-2">${booking.total}</p>
                        <p className="text-gray-600">Seats: {booking.seats.join(', ')}</p>
                      </div>
                    </div>

                    {booking.status === 'confirmed' && (
                      <div className="flex gap-4">
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200">
                          📱 Download Ticket
                        </button>
                        <button className="border border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-2 rounded-lg font-medium transition-colors duration-200">
                          📧 Email Ticket
                        </button>
                        {new Date(booking.date) > new Date() && (
                          <button className="border border-red-300 text-red-600 hover:bg-red-50 px-6 py-2 rounded-lg font-medium transition-colors duration-200">
                            ❌ Cancel Booking
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}