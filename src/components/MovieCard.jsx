import Icon from './Icon.jsx'
import {averageRating} from '../utils/movies.js'
export default function MovieCard({movie, personalRating, onOpen}) {
  return <article className="movie-card">
    <button type="button" className="poster-button" onClick={() => onOpen(movie.id)} aria-label={`View details for ${movie.title}`}>
      <img src={movie.poster} alt={`Illustrated poster for ${movie.title}`} loading="lazy" width="360" height="500" />
      <span className="score-pill"><Icon name="star" size={13} className="fill-accent text-accent"/>{averageRating(movie, personalRating).toFixed(1)}</span>
      {personalRating && <span className="rated-pill"><Icon name="check" size={12}/> Rated</span>}
      <span className="poster-overlay">View details <Icon name="arrow" size={15}/></span>
    </button>
    <div className="card-copy">
      <button className="card-title text-left" onClick={() => onOpen(movie.id)}>{movie.title}</button>
      <p>{movie.year}<span className="meta-dot"/> {movie.genres.join(' · ')}</p>
    </div>
  </article>
}