import {useState} from 'react'
import Icon from './Icon.jsx'
export default function RatingStars({rating, onRate, onClear}) {
  const [hover, setHover] = useState(0)
  return <section aria-label="Your rating" className="rating-box">
    <span className="eyebrow">Make it yours</span>
    <h3>How was the movie?</h3>
    <p>{rating ? `Your rating: ${rating} of 5 stars` : 'Select 1 to 5 stars to rate this movie.'}</p>
    <fieldset className="stars" onMouseLeave={()=>setHover(0)}>
      <legend className="sr-only">Rate the movie from 1 to 5 stars</legend>
      {[1,2,3,4,5].map(n=><label key={n} onMouseEnter={()=>setHover(n)} className={(hover||rating||0)>=n?'star-option filled':'star-option'}>
        <input type="radio" name="movie-rating" value={n} checked={rating===n} onChange={()=>onRate(n)} aria-label={`${n} ${n===1?'star':'stars'}`} />
        <Icon name="star" size={34}/>
      </label>)}
    </fieldset>
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span aria-live="polite" className="rating-status">{rating ? '✓ Rating saved on this device' : 'Your rating will be saved on this device.'}</span>
      {rating && <button type="button" className="text-link" onClick={onClear}>Remove rating</button>}
    </div>
  </section>
}