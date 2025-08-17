import React from 'react'
import GptSearchBar from './GptSearchBar';
import GptMovieSuggestion from './GptMovieSuggestion';

const GptSearch = () => {
  return (
    <>
    <div className='fixed -z-10'>
        <img className= " object-cover md:w-screen h-screen"src="https://assets.nflxext.com/ffe/siteui/vlv3/258d0f77-2241-4282-b613-8354a7675d1a/web/IN-en-20250721-TRIFECTA-perspective_cadc8408-df6e-4313-a05d-daa9dcac139f_large.jpg"/>
        </div>
        <div className=''>
          <GptSearchBar/>
          <GptMovieSuggestion />
        </div>
        </>
        
  
  )
}

export default GptSearch;