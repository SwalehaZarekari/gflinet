
import React from 'react'
import MovieCard from './MovieCard'

const popularMovielist = ({title,movie}) => {
  if(movie==null) return
  return (
    <div className='px-6'>
    <h1 className='font-bold py-2 text-white'>{title}</h1>
   <div className='flex overflow-x-scroll scrollbar-none'> 
   <div className='flex'>
        {movie.map((eachmovie)=>(
        <MovieCard key={eachmovie.id} poster_path={eachmovie.poster_path} movie={eachmovie.id}/>
        ))
    }
    </div>
    </div> 
    </div>
  )
}

export default popularMovielist;