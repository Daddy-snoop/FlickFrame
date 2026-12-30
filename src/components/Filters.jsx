import Icon from './Icon.jsx'
export default function Filters({filters, onChange, genres, years, onReset}) {
  return <div className="filter-bar" aria-label="Movie filters">
    <div className="search-field">
      <Icon name="search" size={19}/>
      <input aria-label="Search movies by title" type="search" placeholder="Search movie titles..." value={filters.query} onChange={e=>onChange('query',e.target.value)}/>
      {filters.query && <button aria-label="Clear search" onClick={()=>onChange('query','')}><Icon name="close" size={16}/></button>}
    </div>
    <label className="filter-field"><span>Genre</span><select aria-label="Genre" value={filters.genre} onChange={e=>onChange('genre',e.target.value)}><option value="">All genres</option>{genres.map(genre=><option key={genre}>{genre}</option>)}</select></label>
    <label className="filter-field"><span>Year</span><select aria-label="Year" value={filters.year} onChange={e=>onChange('year',e.target.value)}><option value="">All years</option>{years.map(year=><option key={year}>{year}</option>)}</select></label>
    <label className="filter-field"><span>Rating</span><select aria-label="Rating" value={filters.rating} onChange={e=>onChange('rating',e.target.value)}><option value="">Any rating</option><option value="3">3+ stars</option><option value="4">4+ stars</option><option value="4.5">4.5+ stars</option></select></label>
    <button type="button" className="reset-button" onClick={onReset}>Reset filters</button>
  </div>
}