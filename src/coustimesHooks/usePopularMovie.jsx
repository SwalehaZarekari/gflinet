import React from 'react'
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { PopMovie } from '../utils/MovieSlice';
import { API_options } from '../utils/constant';

const usePopularMovie = () => {

    const dispatch=useDispatch();

  const getPopmovieApi=async()=>{
    const pop_data = await fetch
    ('https://api.themoviedb.org/3/movie/popular?language=en-US&page=1', API_options)

    const json = await pop_data.json()
    
    dispatch(PopMovie(json.results))
  

  }
  
   useEffect(()=>{
    getPopmovieApi()

  },[])



  
    
  
}

export default usePopularMovie;