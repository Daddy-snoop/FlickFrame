import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {averageRating, filterMovies, sanitizeRatings, formatDate} from '../src/utils/movies.js'
const movies=JSON.parse(readFileSync(new URL('../src/data/movies.json',import.meta.url),'utf8'))
test('catalog has unique keys and valid metadata and poster files',()=>{
  assert.equal(new Set(movies.map(m=>m.id)).size,movies.length)
  assert.ok(movies.length>=10)
  for(const movie of movies){assert.ok(movie.title&&movie.description&&movie.cast.length&&movie.genres.length);assert.ok(movie.rating>=1&&movie.rating<=5);assert.ok(movie.votes>0);assert.equal(Number(movie.releaseDate.slice(0,4)),movie.year);assert.ok(readFileSync(new URL('../public'+movie.poster,import.meta.url)).length)}
})
test('title search ignores case and surrounding whitespace',()=>assert.equal(filterMovies(movies,{}, {query:'  midnight '})[0].title,'Midnight Signal'))
test('genre, year and rating filters use intersection',()=>assert.deepEqual(filterMovies(movies,{}, {genre:'Adventure',year:2025,rating:4.5}).map(m=>m.title),['The Last Horizon']))
test('nonmatching search produces an empty list',()=>assert.deepEqual(filterMovies(movies,{}, {query:'nonexistent movie'}),[]))
test('average includes one local rating; replacement is not counted twice',()=>{
  const m={rating:4,votes:4};assert.equal(averageRating(m,5),4.2);assert.equal(averageRating(m,1),3.4);assert.equal(averageRating(m,undefined),4)
})
test('top rated sort desc and no mutation of original list',()=>{const before=movies.map(m=>m.id);const sorted=filterMovies(movies,{}, {view:'top'});assert.ok(sorted.every((m,i)=>i===0||sorted[i-1].rating>=m.rating));assert.deepEqual(movies.map(m=>m.id),before)})
test('my ratings only returns movies with rating',()=>assert.deepEqual(filterMovies(movies,{m2:4,m5:1},{view:'rated'}).map(m=>m.id),['m2','m5']))
test('invalid storage ratings discarded',()=>assert.deepEqual(sanitizeRatings({m1:5,m3:6,m2:'4',m4:2.5,unknown:2}),{m1:5}))
test('release dates format predictably',()=>assert.equal(formatDate('2025-04-18'),'18 April 2025'))
