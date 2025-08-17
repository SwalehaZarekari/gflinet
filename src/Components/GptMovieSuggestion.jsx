import React from 'react'
import { useSelector } from 'react-redux'
import Movielist from './Movielist'
import MovieCard from './MovieCard'

const GptMovieSuggestion = () => {
    const gptName=useSelector((store)=>store.gptSearch?.moviename)
    console.log("hello", gptName)
    const gptResult=useSelector((store)=>store.gptSearch?.moviresult)
    if(gptName==null || gptResult==null) return null
    

  

  return (







        <div className="p-4 mt-40 mx-2 bg-black text-white bg-opacity-50">
      <div>
        {gptName.map((eachmovie, index) => {
          const movies = gptResult[index]
          // Check if the movie list is valid and has at least one with poster_path
          const validMovies = movies?.filter((m) => m?.poster_path)

          if (!validMovies || validMovies.length === 0) return

          return (
            
              <Movielist key={eachmovie.id || index}  title={eachmovie} movie={validMovies} />
          
          )
        })}
      </div>
    </div>
  )




    

       
   /* <div className="p-4 mt-40 mx-2 bg-black text-white bg-opacity-60">
      <div >
      
    
        { 
        gptName.map((eachmovie ,index)=>(
            <div>
             <Movielist key={eachmovie.id} title={eachmovie} 
             movie={gptResult[index]}/>
            </div>
            
            

            

        ))}
        </div>
    </div>*/

  
    
  
}

export default GptMovieSuggestion;