import React from 'react'
import { useDispatch } from 'react-redux';
import { API_options } from '../utils/constant';
import { TopMovie } from '../utils/MovieSlice';
import { useEffect } from 'react';

const useTopRatedMovie = () => {


    const dispatch=useDispatch();

  const getTopRatedApi=async()=>{
    const pop_data = await fetch
    ('https://api.themoviedb.org/3/movie/top_rated?language=en-US&page=1', API_options)

    const json = await pop_data.json()
    
    dispatch(TopMovie(json.results))
  

  }
  
   useEffect(()=>{
    getTopRatedApi()
 
},[])
}

export default useTopRatedMovie