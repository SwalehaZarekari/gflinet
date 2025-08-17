  import { API_options } from '../utils/constant';
import { useDispatch, useSelector } from 'react-redux';
import { addMovie } from '../utils/MovieSlice';
import { useEffect } from 'react';

  /* we written this inside useffect bzz it would run every time the component renders So we use useEffect() to control when and how often that logic runs.bcz it will render only once  */
import React from 'react'

const useNowPlayingMovies = () => {
 

    const dispatch=useDispatch();
    

  const getlatestmovieApi=async()=>{
    const movie_data = await fetch
    ('https://api.themoviedb.org/3/movie/now_playing?page=1', API_options)

    const json = await movie_data.json()
    
    dispatch(addMovie(json.results))
  

  }
  
   useEffect(()=>{
      getlatestmovieApi()

  },[])
}
export default useNowPlayingMovies;