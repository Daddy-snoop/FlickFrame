// Seed ratings represent a fictional community. Each browser contributes one editable rating per movie.
export function averageRating(movie, personalRating) {
  return Number(((movie.rating * movie.votes + (personalRating || 0)) /
    (movie.votes + (personalRating ? 1 : 0))).toFixed(1))
}
export function filterMovies(movies, ratings, filters) {
  const { query = '', genre = '', year = '', rating = '', sort = 'featured', view = 'all' } = filters
  const result = movies.filter(movie =>
    movie.title.toLowerCase().includes(query.trim().toLowerCase()) &&
    (!genre || movie.genres.includes(genre)) &&
    (!year || String(movie.year) === String(year)) &&
    (!rating || averageRating(movie, ratings[movie.id]) >= Number(rating)) &&
    (view !== 'rated' || Boolean(ratings[movie.id]))
  )
  if (sort === 'rating' || view === 'top') return result.sort((a,b) => averageRating(b, ratings[b.id]) - averageRating(a, ratings[a.id]))
  if (sort === 'newest') return result.sort((a,b) => b.year - a.year)
  if (sort === 'title') return result.sort((a,b) => a.title.localeCompare(b.title))
  return result
}
export function sanitizeRatings(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return {}
  return Object.fromEntries(Object.entries(input).filter(([id, rating]) =>
    /^m\d+$/.test(id) && Number.isInteger(rating) && rating >= 1 && rating <= 5
  ))
}
export function formatDate(value) {
  return new Intl.DateTimeFormat('en-GB', {day:'numeric', month:'long', year:'numeric',timeZone:'UTC'}).format(new Date(value))
}
