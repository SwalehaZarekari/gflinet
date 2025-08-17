import React, { useState } from 'react';
import { getAuth, signOut } from "firebase/auth";

import { useSelector } from 'react-redux';


const Accordion = () => {
    const user=useSelector((store)=>store.user)

  

   const handleSignedOut=()=>{
    

const auth = getAuth();
signOut(auth).then(() => {
  

  // Sign-out successful.
}).catch((error) => {
  // An error happened.
});
   }



  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => 
    {setIsOpen(!isOpen)};

  return (
  


  
    <div className="relative">
      <button
        onClick={toggleAccordion}
        className="text-white my-2.5"
      >
        🔽
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-36 bg-black text-white rounded shadow-lg ">
          <div className="flex p-2 hcursor-pointer">
            <img
              className="w-6 h-6 mr-2"
              src="https://occ-0-2484-2164.1.nflxso.net/dnm/api/v6/vN7bi_My87NPKvsBoib006Llxzg/AAAABZHGvGso7Ju34l91G3R3IEDBQ6EBNSqP1yYoXEQPp12U7NgE037YbJLjtjQS-KIqTPkAbsnDG0vKEoWSp66TSJ0eKhB2ZHI.png?r=6fb"
              alt="Kids"
            />
            <p className="text-sm font-medium">Kids</p>
          </div>

          <div className="flex  p-2">
            <span className="mr-2 pt-2">👤</span>
            <p className="text-sm font-medium">{user.displayName}</p>
          </div>

          <div className="border-t border-gray-600 p-2 ">
            <button className="text-sm font-medium " onClick={handleSignedOut} >Sign Out of Netflix</button>
          </div>
        </div>
      )}
    </div>
  );
};



      
    
  


export default Accordion;
