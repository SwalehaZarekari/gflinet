import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Img_CDN } from '../utils/constant';
import { API_options } from '../utils/constant';
import { TrailerClickmovie } from '../utils/MovieSlice';
import { useNavigate } from 'react-router-dom';

const MovieCard = ({poster_path,movie}) => {
   const dispatch=useDispatch()
   const navigate=useNavigate()
  

      const getmovieVideo= async(movie)=>{
                      const movividdata =await fetch(
                        `https://api.themoviedb.org/3/movie/${movie}/videos?language=en-US`,
                         API_options) 
                      const json= await movividdata.json()
                      const data=json.results
                      const ecahdata=data[0]
                      console.log(ecahdata)

                      
                  
                      dispatch(TrailerClickmovie(ecahdata))
                      
                      
                      
      
            
          
                   };
                    
                   
    
    
      
  

     const handleButtonClick=() =>{
        if (movie) {
            getmovieVideo(movie);
            navigate("/trailer")
          
        } else {
            console.log('No movie ID provided');
        }
          
                  



                  

  






  }
  
  
  




  



  return (
    <>
    <div className='w-36 md:w-48 pr-4'>
      <img className=''src={Img_CDN + poster_path}/>
      <div className='relative -top-20  ' onClick={ handleButtonClick}>
        <button className=' ml-2 p-2 rounded-r-full bg-slate-50 text-black font-extrabold text-lg'>▷</button>
        </div>{/*here imgudn is general link wgich is require for image an in posterpath keyor poster number is given to complete image */}
    </div>
     
     </>
  )
}

export default MovieCard;