import {useEffect, useRef} from 'react'
import Icon from './Icon.jsx'
import RatingStars from './RatingStars.jsx'
import {averageRating, formatDate} from '../utils/movies.js'
export default function MovieDetails({movie, personalRating, onRate, onClear, onClose}) {
  const dialogRef = useRef(null)
  useEffect(()=>{
    const dialog=dialogRef.current
    if (!dialog.open) dialog.showModal()
    const previousOverflow=document.body.style.overflow
    document.body.style.overflow='hidden'
    return ()=>{document.body.style.overflow=previousOverflow; if(dialog.open) dialog.close()}
  },[])
  return <dialog ref={dialogRef} className="detail-dialog" aria-labelledby="detail-title" onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===e.currentTarget)onClose()}}>
    <div className="detail-inner">
      <button className="close-button" type="button" aria-label="Close movie details" onClick={onClose}><Icon name="close" size={22}/></button>
      <div className="detail-grid">
        <img src={movie.poster} alt={`Poster for ${movie.title}`} className="detail-poster"/>
        <div>
          <span className="eyebrow">Movie details</span>
          <h2 id="detail-title">{movie.title}</h2>
          <div className="detail-meta">
            <span><Icon name="calendar" size={15}/>{movie.year}</span><span><Icon name="clock" size={15}/>{movie.runtime} min</span><span className="detail-score"><Icon name="star" className="fill-accent text-accent" size={17}/>{averageRating(movie,personalRating).toFixed(1)} / 5</span>
          </div>
          <div className="genre-tags">{movie.genres.map(g=><span key={g}>{g}</span>)}</div>
          <p className="description">{movie.description}</p>
          <dl className="detail-facts"><div><dt>Release date</dt><dd>{formatDate(movie.releaseDate)}</dd></div><div><dt>Director</dt><dd>{movie.director}</dd></div><div><dt>Cast</dt><dd>{movie.cast.join(', ')}</dd></div><div><dt>Rating votes</dt><dd>{movie.votes+(personalRating?1:0)} <small>(includes mock votes)</small></dd></div></dl>
        </div>
      </div>
      <RatingStars rating={personalRating} onRate={onRate} onClear={onClear}/>
    </div>
  </dialog>
}