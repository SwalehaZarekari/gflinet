import { useSelector } from "react-redux"

import useMovieTrailer from "../coustimesHooks/useMovieTrailer"

/*here for video we will in tdmd app give movie key then from that we will take video so watch video in file */

const VideoBg = ({ movie_ID }) => {
  

    /*This is one wa you can use dynamic way or else using redux maing slice and all */
    /*const [trailerId,settrailerId]=useState()*/
      useMovieTrailer(movie_ID)
      
    const movieTrailer=useSelector((store)=>store.movie.movieTrailer)
   /*w-scereen mane puri scereen 100% */

  return (
    <div>
      <iframe className="w-screen aspect-video" src={"https://www.youtube.com/embed/" + movieTrailer?.key  + "?si=WckkEC2idBzAJogS&autoplay=1&mute=1"} 
    title="YouTube video player" 
    
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
    ></iframe>
    </div>
  )
}

export default VideoBg;