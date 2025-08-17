import React from 'react'
import Accordion from './Accordian.jsx';

import { useSelector } from 'react-redux';
import { useEffect} from 'react';
import { useNavigate} from 'react-router-dom';
import { useDispatch} from 'react-redux';
import { onAuthStateChanged,getAuth } from 'firebase/auth';
import { removeUser , addUser} from '../utils/userSlice.jsx';
import { HandleButton } from '../utils/GptSearchSlice.jsx';
import { IdentifyLang } from '../utils/Languageconstant.jsx';
import { SelectLang } from '../utils/langSlice.jsx';




const Headre = ({}) => {

  const nevigate=useNavigate();
  const dispatch=useDispatch();
 const content=useSelector((store)=>store.movie?.clickmovieTRAILER);
  /*at first this path was written in body file but when its comes to navigate we did it on login and since that has bugs do we write this code in header file bcs we login logut heade rfile will presnt */
       useEffect(()=>{
     
     const auth = getAuth();
     const unsubscribe= onAuthStateChanged(auth, (user) => {
       if (user) {
         const {uid,email,displayName}=user
         dispatch(addUser({uid:uid,email:email ,displayName:displayName}));
          nevigate("/Browse")
         
         // ...
       } else {
        dispatch(removeUser())
         nevigate("/")
         // User is signed out
         // ...
       }
     });
     
     return()=>unsubscribe
       }
       ,[]) 

       /*This is important in React, so that when your component is removed (unmounted), Firebase doesn’t try to call the state updater (dispatch) on a destroyed component, which causes memory leaks or warnings.*/

    const handleGptSearch=()=>{
      dispatch(HandleButton())

    }   
     
    const handleSelectLang=(e)=>{
      dispatch(SelectLang(e.target.value))

    }

    
  const user=useSelector((store)=>store.user)
    const gpt=useSelector((store)=>store.gptSearch?.showGptbutton);
  
  return (
    <div className=' absolute w-full md:px-8 md:py-2 bg-gradient-to-b from-black z-10 flex justify-between'>
        <img className=" w-20 md:w-44" src="https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2025-07-24/consent/87b6a5c0-0104-4e96-a291-092c11350111/019808e2-d1e7-7c0f-ad43-c485b7d9a221/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png" 
        alt="logo"/>

        
         
      {user &&
        <div className='p-2 mx-0 mt-0 flex'>
        { gpt && <select className='p-1 m-2 bg-gray-900 text-white text-sm' onChange={handleSelectLang}>{IdentifyLang.map((lang)=>(
            <option key={lang.identifer}>
              {lang.name}

            </option>
            

          ))}
          </select>}

        <button className='bg-red-600 text-white mt-1.5 text-sm w-24 h-7 rounded-md font-bold ' onClick={handleGptSearch}>{gpt==false ? "Gpt Search": "Home"}</button>
          <img  className = "w-12 h-12 p-2 -mt-1 rounded-xl"alt="logo" src="https://occ-0-2484-2164.1.nflxso.net/dnm/api/v6/vN7bi_My87NPKvsBoib006Llxzg/AAAABTZ2zlLdBVC05fsd2YQAR43J6vB1NAUBOOrxt7oaFATxMhtdzlNZ846H3D8TZzooe2-FT853YVYs8p001KVFYopWi4D4NXM.png?r=229"/>
           <Accordion/>
          
        </div>}

      
    </div>
  





  )
}

export default Headre