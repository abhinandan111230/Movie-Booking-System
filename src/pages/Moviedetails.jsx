import React, { useState } from 'react'

export default function Moviedetails() {
  // Sample movie data - in a real app, this would be fetched based on the ID
  const movie = {
    id: 1,
    title: "The Dark Knight",
    genre: "Action, Crime, Drama",
    rating: 9.0,
    duration: "152 min",
    releaseDate: "2008",
    director: "Christopher Nolan",
    cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart", "Michael Caine"],
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice. Driven by the loss of his parents, he must become the hero Gotham deserves but doesn't want.",
    image: "https://images.unsplash.com/photo-1489599735734-79b4d4c4b5c8?w=800&h=1200&fit=crop",
    trailer: "https://www.youtube.com/watch?v=EXeTwQWrcwY",
    reviews: [
      { user: "MovieFan123", rating: 10, comment: "Absolute masterpiece! Heath Ledger's Joker is iconic." },
      { user: "CinemaLover", rating: 9, comment: "Nolan's best work. The action sequences are breathtaking." },
      { user: "ActionHero", rating: 9, comment: "Dark, intense, and brilliantly acted. A must-watch." }
    ]
  }

  const [selectedSeats, setSelectedSeats] = useState([])
  const [showTrailer, setShowTrailer] = useState(false)

  const [seats] = useState(() => Array.from({ length: 50 }, (_, i) => ({
    id: i + 1,
    row: String.fromCharCode(65 + Math.floor(i / 10)),
    number: (i % 10) + 1,
    available: Math.random() > 0.3, // Random availability for demo
    price: Math.random() > 0.5 ? 15 : 12
  })))

  const toggleSeat = (seatId) => {
    setSelectedSeats(prev =>
      prev.includes(seatId)
        ? prev.filter(id => id !== seatId)
        : [...prev, seatId]
    )
  }

  const totalPrice = selectedSeats.reduce((sum, seatId) => {
    const seat = seats.find(s => s.id === seatId)
    return sum + (seat?.price || 0)
  }, 0)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-96 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={movie.image}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="text-white max-w-2xl">
            <h1 className="text-5xl font-bold mb-4">{movie.title}</h1>
            <div className="flex items-center gap-4 mb-4">
              <span className="bg-yellow-500 text-black px-3 py-1 rounded-full font-semibold">
                ⭐ {movie.rating}
              </span>
              <span className="text-lg">{movie.genre}</span>
              <span className="text-lg">⏱️ {movie.duration}</span>
            </div>
            <p className="text-lg leading-relaxed mb-6">{movie.description}</p>
            <div className="flex gap-4">
              <button
                onClick={() => setShowTrailer(!showTrailer)}
                className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-colors"
              >
                🎬 {showTrailer ? 'Hide' : 'Watch'} Trailer
              </button>
              <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold transition-colors">
                Book Tickets
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Trailer Modal */}
      {showTrailer && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[80vh] overflow-hidden">
            <div className="p-4 border-b flex justify-between items-center">
              <h3 className="text-xl font-bold">Watch Trailer</h3>
              <button
                onClick={() => setShowTrailer(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            <div className="aspect-video">
              <iframe
                src={`https://www.youtube.com/embed/${movie.trailer.split('v=')[1]}`}
                title="Movie Trailer"
                className="w-full h-full"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Movie Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Details */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-3xl font-bold mb-6">Movie Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Director</h3>
                  <p className="text-gray-600">{movie.director}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Release Year</h3>
                  <p className="text-gray-600">{movie.releaseDate}</p>
                </div>
                <div className="md:col-span-2">
                  <h3 className="font-semibold text-gray-900 mb-2">Cast</h3>
                  <div className="flex flex-wrap gap-2">
                    {movie.cast.map((actor, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm"
                      >
                        {actor}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-3xl font-bold mb-6">Reviews</h2>
              <div className="space-y-6">
                {movie.reviews.map((review, index) => (
                  <div key={index} className="border-b border-gray-100 pb-6 last:border-b-0">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-gray-900">{review.user}</span>
                      <span className="bg-yellow-500 text-black px-2 py-1 rounded text-sm font-semibold">
                        ⭐ {review.rating}
                      </span>
                    </div>
                    <p className="text-gray-600">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Section */}
          <div className="space-y-6">
            {/* Seat Selection */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4">Select Seats</h3>
              <div className="mb-4">
                <div className="text-center mb-4">
                  <div className="w-full h-4 bg-gray-300 rounded mb-2"></div>
                  <span className="text-sm text-gray-600">SCREEN</span>
                </div>
                <div className="grid grid-cols-10 gap-1 max-w-xs mx-auto">
                  {seats.slice(0, 50).map(seat => (
                    <button
                      key={seat.id}
                      onClick={() => seat.available && toggleSeat(seat.id)}
                      disabled={!seat.available}
                      className={`w-6 h-6 rounded text-xs font-semibold transition-all ${
                        !seat.available
                          ? 'bg-gray-300 cursor-not-allowed'
                          : selectedSeats.includes(seat.id)
                          ? 'bg-green-500 text-white'
                          : 'bg-blue-100 hover:bg-blue-200'
                      }`}
                      title={`Row ${seat.row}, Seat ${seat.number} - $${seat.price}`}
                    >
                      {seat.number}
                    </button>
                  ))}
                </div>
              </div>

              {/* Legend */}
              <div className="flex justify-center gap-4 text-sm mb-4">
                <div className="flex items-center gap-1">
                  <div className="w-4 h-4 bg-blue-100 rounded"></div>
                  <span>Available</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-4 h-4 bg-green-500 rounded"></div>
                  <span>Selected</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-4 h-4 bg-gray-300 rounded"></div>
                  <span>Occupied</span>
                </div>
              </div>
            </div>

            {/* Booking Summary */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4">Booking Summary</h3>
              {selectedSeats.length > 0 ? (
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Seats selected:</span>
                    <span>{selectedSeats.length}</span>
                  </div>
                  <div className="flex justify-between font-semibold">
                    <span>Total:</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  <button className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 rounded-xl font-semibold hover:from-green-700 hover:to-green-800 transition-all duration-200">
                    Confirm Booking
                  </button>
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">Select seats to continue</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}