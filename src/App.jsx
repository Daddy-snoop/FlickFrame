import {useState, useMemo, useRef, useEffect} from 'react'
import movies from './data/movies.json'
import {averageRating, filterMovies} from './utils/movies.js'
import useRatings from './hooks/useRatings.js'
import Icon from './components/Icon.jsx'
import MovieCard from './components/MovieCard.jsx'
import MovieDetails from './components/MovieDetails.jsx'
import Filters from './components/Filters.jsx'
const initialFilters={query:'',genre:'',year:'',rating:'',sort:'featured'}
const genres=[...new Set(movies.flatMap(movie=>movie.genres))].sort()
const years=[...new Set(movies.map(movie=>movie.year))].sort((a,b)=>b-a)
const heroMovie=movies[0]
const tabs=[{id:'all',label:'Discover'},{id:'top',label:'Top rated'},{id:'rated',label:'My ratings'}]
export default function App(){
  const [filters,setFilters]=useState(initialFilters)
  const [view,setView]=useState('all')
  const [selectedId,setSelectedId]=useState(null)
  const {ratings,rateMovie,clearRating,storageAvailable}=useRatings()
  const selected=movies.find(movie=>movie.id===selectedId)
  const catalog=useRef(null)
  const opener=useRef(null)
  const visible=useMemo(()=>filterMovies(movies,ratings,{...filters,view}),[ratings,filters,view])
  const ratedCount=movies.filter(movie=>ratings[movie.id]).length
  function openMovie(id){opener.current=document.activeElement;setSelectedId(id)}
  function closeMovie(){setSelectedId(null);requestAnimationFrame(()=>opener.current?.focus())}
  function switchView(id){setView(id);setFilters({...initialFilters,sort:id==='top'?'rating':'featured'});requestAnimationFrame(()=>catalog.current?.scrollIntoView({behavior:'smooth',block:'start'}))}
  useEffect(()=>{document.title='Flickframe | Discover your next favorite movie'},[])
  return <>
    <a href="#catalog" className="skip-link">Skip to movies</a>
    <header className="site-header">
      <div className="container nav-wrap">
        <a className="brand" href="#top" aria-label="Flickframe home"><span className="brand-mark"><Icon name="film" size={24}/></span><span>flick<span className="brand-accent">frame.</span></span></a>
        <nav aria-label="Movie views" className="nav-tabs">{tabs.map(tab=><button key={tab.id} type="button" aria-current={view===tab.id?'page':undefined} onClick={()=>switchView(tab.id)} className={view===tab.id?'nav-active':''}>{tab.label}{tab.id==='rated'&&ratedCount>0&&<span className="nav-count">{ratedCount}</span>}</button>)}</nav>
        <span className="header-label"><span className="live-dot"/> DEMO CATALOG</span>
      </div>
    </header>
    <main id="top" className="container">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-kicker"><span/> CURATED MOVIE DISCOVERY</span>
          <h1>Your next<br/>favorite <em>film.</em></h1>
          <p>Find something worth watching. Explore stories, discover new genres, and give every movie your own star rating.</p>
          <div className="flex flex-wrap gap-3 hero-actions">
            <button className="primary-button" onClick={()=>switchView('all')}>Explore movies <Icon name="arrow" size={20}/></button>
            <button className="secondary-button" onClick={()=>openMovie(heroMovie.id)}>Featured film <Icon name="chevron" size={18}/></button>
          </div>
          <div className="hero-stats"><span><strong>{movies.length}</strong> films to discover</span><span className="stat-divider"/><span><strong>{genres.length}</strong> genres</span><span className="stat-divider"/><span><strong>{ratedCount}</strong> rated by you</span></div>
        </div>
        <button className="hero-feature" aria-label={`Featured film: ${heroMovie.title}`} onClick={()=>openMovie(heroMovie.id)}>
          <img src={heroMovie.poster} alt={`Featured poster for ${heroMovie.title}`} width="360" height="500"/>
          <div className="hero-feature-label"><span>FEATURED FILM</span><strong>{heroMovie.title}</strong><div>{heroMovie.year} · {heroMovie.genres[0]} <span className="feature-score"><Icon name="star" size={15} className="fill-accent text-accent"/>{averageRating(heroMovie,ratings[heroMovie.id]).toFixed(1)}</span></div></div>
        </button>
      </section>
      <section ref={catalog} id="catalog" className="catalog" aria-labelledby="catalog-title">
        <div className="catalog-heading"><div><p className="eyebrow"><span className="mini-line"/> THE COLLECTION</p><h2 id="catalog-title">{view==='rated'?'Your ratings':view==='top'?'Top rated movies':'Discover movies'}</h2><p>{view==='rated'?'Keep track of the films you’ve scored.':'Find a movie that matches your mood.'}</p></div><span className="demo-note">Mock data · Original fictional posters</span></div>
        {!storageAvailable&&<p role="status" className="storage-warning">Local storage is unavailable. Your ratings will last for this session only.</p>}
        <Filters filters={filters} onChange={(key,value)=>setFilters(prev=>({...prev,[key]:value}))} genres={genres} years={years} onReset={()=>setFilters({...initialFilters,sort:view==='top'?'rating':'featured'})}/>
        <div className="result-bar"><p role="status">Showing <strong>{visible.length}</strong> of {movies.length} movies</p><label>Sort by <select value={view==='top'?'rating':filters.sort} disabled={view==='top'} onChange={e=>setFilters(prev=>({...prev,sort:e.target.value}))}><option value="featured">Featured</option><option value="rating">Highest rated</option><option value="newest">Newest first</option><option value="title">Title A–Z</option></select></label></div>
        {visible.length ? <div className="movie-grid">{visible.map(movie=><MovieCard key={movie.id} movie={movie} personalRating={ratings[movie.id]} onOpen={openMovie}/>)}</div> : <div className="empty-state"><Icon name={view==='rated'?'star':'search'} size={40}/><h3>{view==='rated'&&!ratedCount?'No ratings yet':'No matching movies'}</h3><p>{view==='rated'&&!ratedCount?'Discover a film, open its details, and select a star rating.':'Try a different search or remove a filter.'}</p><button className="primary-button" onClick={()=>view==='rated'?switchView('all'):setFilters(initialFilters)}>{view==='rated'?'Discover movies':'Clear filters'}</button></div>}
      </section>
      <footer className="footer"><span>© Flickframe · GUVI Movie Review Mini Project</span><span>Fictional catalog · Ratings saved locally · No API key required</span></footer>
    </main>
    {selected&&<MovieDetails key={selected.id} movie={selected} personalRating={ratings[selected.id]} onRate={value=>rateMovie(selected.id,value)} onClear={()=>clearRating(selected.id)} onClose={closeMovie}/>}
  </>
}