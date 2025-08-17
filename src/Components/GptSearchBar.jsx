import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Languageconstant from '../utils/Languageconstant';
import genAI from '../utils/geminiClient';
import { API_options } from '../utils/constant';
import { addGptMovieResult } from '../utils/GptSearchSlice';

const GptSearchBar = () => {
  const langkey = useSelector((store) => store.lang.changelang);
  const serchText = useRef(null);
  const dispatch=useDispatch();
  
  const gettdmdSearchMovies=async(movie)=>{
    const data=await fetch('https://api.themoviedb.org/3/search/movie?query='+movie+'&include_adult=false&language=en-US&page=1', API_options)
    const json= await data.json()
    return json.results;
    
  
  }

  



  const handleSearchButton = async () => {
    
  
  const query = serchText.current?.value?.trim();
  if (!query) {
    alert("Please enter a search term.");
    return;
  }

  try {
    const gptQuery = `Act as a movie recommendation system where the user searches for "${query}". Return 10 Indian movies in comma seprated value:Eg-Raaz,tumbaad,pizza etc.`;

    const model = genAI.getGenerativeModel({ model: "models/gemini-1.5-flash" });

    const result = await model.generateContent(gptQuery);

    const text = await result.response.text();
    console.log("Gemini Response:", text);
    
    const gptGaveMovies=text.split(',') /* split will give this in array format */
    const ListOFmovies=gptGaveMovies.map((movie)=>gettdmdSearchMovies(movie));
    const tdmdres = await Promise.all(ListOFmovies);  /*here we are using map  over a function so promise is needed */
    console.log(tdmdres)
    dispatch(addGptMovieResult({moviename:gptGaveMovies,moviresult:tdmdres}))

    console.log(gptGaveMovies)
  } catch (error) {
    console.error("Gemini API Error:", error);
    alert("Something went wrong. Please check your API key or model.");
  }
};





  return (
    <div className=" mx-2 p-2 md:mx-2 md:mb-0 md:p-4 md:flex md:justify-center">
      <form
        className="w-[80%] absolute top-[15%] bg-black opacity-90 m-1 p-1 md:m-3 md:p-3 md:w-6/12"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          type="text"
          className=" ml-2 mr-2 w-[70%] my-1 md:ml-10 md:mr-2 p-1 md:w-4/6"
          placeholder={Languageconstant[langkey].serchPlaceholder}
          ref={serchText}
        />
        <button
          className="bg-red-600 text-white font-semibold p-2 text-sm md:text-lg rounded-lg m-1 md:p-1 w-[20%] active:bg-purple-900"
          onClick={handleSearchButton}
        >
          {Languageconstant[langkey].serchButton}
        </button>
      </form>
    </div>
  );
};

export default GptSearchBar;
