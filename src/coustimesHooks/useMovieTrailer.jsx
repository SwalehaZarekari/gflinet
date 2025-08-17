import React, { useEffect, useState } from 'react'
import { API_options } from '../utils/constant'
import { useDispatch} from 'react-redux'
import { MovieTrailer } from '../utils/MovieSlice'


/*here movie_Id is parameter not a prp so dont write it in curly bracket*/
const useMovieTrailer = (movie_Id) => {


    const dispatch=useDispatch();
                      
    const getmovieVideo= async()=>{
                const movividdata =await fetch(
                  `https://api.themoviedb.org/3/movie/${movie_Id}/videos?language=en-US`,
                   API_options) 
                const json= await movividdata.json()
                
                const Trailer =json.results[0]
                

                dispatch(MovieTrailer(Trailer))           
                /*settrailerId(Trailer)*/
    
             }
    
             useEffect(()=>{
                getmovieVideo()
             },[])
    


}


export default useMovieTrailer;