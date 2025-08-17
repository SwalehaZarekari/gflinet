import React from 'react'
import { useSelector } from 'react-redux';
import Headre from './Headre';
import { useNavigate } from 'react-router-dom';


const ClickMovieTrailer = () => {
  const navigate=useNavigate()

   const content=useSelector((store)=>store.movie?.clickmovieTRAILER);
   const handleButton=()=>{
    navigate("/Browse")

   }

   
  
  return (
    <div className="w-full h-screen bg-black ">
      <button className='bg-red-700 rounded-lg font-bold text-white p-1 md:p-2 m-2 absolute right-7 ' onClick={handleButton}>Back</button>
    { !content ||content.key==null ? (<div><h1 className='text-center text-white'>Oops Trailer not Available</h1></div>):

      (<iframe className="w-full h-full py-20  md:p-0" src={"https://www.youtube.com/embed/"+ content?.key +"?si=HUyLCYiPtlclEDkZ"}
    title="YouTube video player" 
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
    >
      </iframe>)
      }
      
      
      </div>
  )
}

export default ClickMovieTrailer;