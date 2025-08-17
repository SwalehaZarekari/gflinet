
import Headre from './Headre';
import useNowPlayingMovies from '../coustimesHooks/useNowPlayingMovies';
import MainContainer from './MainContainer';
import SecondaryContainer from './SecondaryContainer';
import usePopularMovie from '../coustimesHooks/usePopularMovie';
import useTopRatedMovie from '../coustimesHooks/useTopRatedMovie';
import useUpcomingMovie from '../coustimesHooks/useUpcomingMovie';
import GptSearch from './GptSearch';
import { useSelector } from 'react-redux';




const Browse = () => {

  const gpt=useSelector((store)=>store.gptSearch?.showGptbutton);

  

  
  useNowPlayingMovies()
  usePopularMovie()
  useTopRatedMovie()
  useUpcomingMovie();
  



  return (
    <div>
  <Headre/>
  {
   gpt ?
    (<GptSearch/>) :
    (
    <> 
    <MainContainer/>
     <SecondaryContainer/>
     
     </>
     )
     }
     
  </div>

  
  );
};

export default Browse;