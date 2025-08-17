import React from 'react'
import Movielist from './Movielist';
import { useSelector } from 'react-redux'
import popularMovielist from './popularMovielist';
import TopRatedlist from './TopRatedlist';
import UpcomingList from './UpcomingList';




const SecondaryContainer = () => {
   const movie=useSelector((store)=>store.movie.nowplayingmovie);
   const popmov=useSelector((store)=>store.movie.popularMovie);
    const topRate=useSelector((store)=>store.movie.topRatedMobie);
        const cominMov=useSelector((store)=>store.movie.upcoming);

   
  if (!movie || !popmov || !topRate || !cominMov) return null;
   
  return (
   
    
     <div className=' bg-black'>
      <div className='relative -mt-30 md:-mt-52'>
      <Movielist title={"NowPlayingMovie"} movie={movie}/>
      <popularMovielist title={"Popular Movie"} movie={popmov}/>
     <TopRatedlist title={"Top Rated MOvies"} movie={topRate}/>
     <UpcomingList title={"Upcoming Movies"} movie={cominMov}/>
     
      
    </div>
    </div>)
  
}

export default SecondaryContainer;