import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Movies() {
  const navigate = useNavigate()

  // Sample movie data - in a real app, this would come from an API
  const [movies] = useState([
    {
      id: 1,
      title: "The Dark Knight",
      genre: "Action, Crime, Drama",
      rating: 9.0,
      duration: "152 min",
      image: "https://images.unsplash.com/photo-1489599735734-79b4d4c4b5c8?w=400&h=600&fit=crop",
      description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham..."
    },
    {
      id: 2,
      title: "Inception",
      genre: "Action, Sci-Fi, Thriller",
      rating: 8.8,
      duration: "148 min",
      image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop",
      description: "A thief who steals corporate secrets through the use of dream-sharing technology..."
    },
    {
      id: 3,
      title: "Pulp Fiction",
      genre: "Crime, Drama",
      rating: 8.9,
      duration: "154 min",
      image: "https://images.unsplash.com/photo-1489599735734-79b4d4c4b5c8?w=400&h=600&fit=crop",
      description: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine..."
    },
    {
      id: 4,
      title: "The Shawshank Redemption",
      genre: "Drama",
      rating: 9.3,
      duration: "142 min",
      image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop",
      description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption..."
    },
    {
      id: 5,
      title: "Forrest Gump",
      genre: "Drama, Romance",
      rating: 8.8,
      duration: "142 min",
      image: "https://images.unsplash.com/photo-1489599735734-79b4d4c4b5c8?w=400&h=600&fit=crop",
      description: "The presidencies of Kennedy and Johnson, Vietnam, Watergate, and other events unfold..."
    },
    {
      id: 6,
      title: "The Matrix",
      genre: "Action, Sci-Fi",
      rating: 8.7,
      duration: "136 min",
      image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop",
      description: "A computer hacker learns from mysterious rebels about the true nature of his reality..."
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('All')

  const genres = ['All', 'Action', 'Drama', 'Sci-Fi', 'Crime', 'Romance', 'Thriller']

  const filteredMovies = movies.filter(movie => {
    const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         movie.genre.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesGenre = selectedGenre === 'All' || movie.genre.includes(selectedGenre)
    return matchesSearch && matchesGenre
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              🎬 Discover Amazing Movies
            </h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Explore our curated collection of blockbuster hits and hidden gems
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search */}
            <div className="flex-1 w-full md:w-auto">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search movies..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
                <div className="absolute left-4 top-3.5 text-gray-400">
                  🔍
                </div>
              </div>
            </div>

            {/* Genre Filter */}
            <div className="flex gap-2 flex-wrap">
              {genres.map(genre => (
                <button
                  key={genre}
                  onClick={() => setSelectedGenre(genre)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    selectedGenre === genre
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Movies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredMovies.map(movie => (
            <div
              key={movie.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 cursor-pointer group"
              onClick={() => navigate(`/movies/${movie.id}`)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-black bg-opacity-70 text-white px-2 py-1 rounded-lg text-sm font-semibold">
                  ⭐ {movie.rating}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white text-sm line-clamp-3">
                      {movie.description}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {movie.title}
                </h3>
                <p className="text-gray-600 text-sm mb-2">{movie.genre}</p>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 text-sm">⏱️ {movie.duration}</span>
                  <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredMovies.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🎭</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No movies found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  )
}