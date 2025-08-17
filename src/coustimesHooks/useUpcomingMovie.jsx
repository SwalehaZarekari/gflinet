import React from 'react'
import { useEffect} from 'react';
import { API_options } from '../utils/constant';
import { useDispatch } from 'react-redux';
import { UpComeMovie } from '../utils/MovieSlice';

const useUpcomingMovie = () => {
  const dispatch=useDispatch();

  const getupcomedApi=async()=>{
    const pop_data = await fetch
    ('https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=1', API_options)

    const json = await pop_data.json()
    
    dispatch(UpComeMovie(json.results))
  

  }
  
   useEffect(()=>{
    getupcomedApi()
 
},[])

}
export default useUpcomingMovie
