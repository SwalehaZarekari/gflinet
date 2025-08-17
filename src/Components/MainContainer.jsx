import React from 'react'
import VideoBg from './VideoBg.jsx'
import VideoTitle from './VideoTitle.jsx'
import appStore from '../utils/appStore';
import { useSelector } from 'react-redux';


const MainContainer = () => {
     const movie=useSelector((store)=>store.movie?.nowplayingmovie)
    
        /*It checks if movie is null or undefined, and if so, it exits the function or stops rendering early. ➤ If movie is null or undefined,
    ➤ Then don’t render anything — just exit the component.
    
     */
        
        
       if(movie==null)return
    
        const Mainmovie=movie[0]
        
        const {original_title,overview,id}=Mainmovie;

 /*pases as props */
  return (
    <div className='pt-[20%] bg-black md:pt-0'>

    <VideoTitle title={original_title} overview={overview} /> 
    <VideoBg movie_ID={id}/>
    </div>

  )
    
  
}

export default MainContainer;