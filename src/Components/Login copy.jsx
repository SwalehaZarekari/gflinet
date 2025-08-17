import React, { useRef, useState } from 'react'
import Headre from './Headre'
import emailvalidation from '../utils/emailvalidation';

const Login = () => {
  const [IsSignInForm,setIsSignInForm]=useState(true);
  const toggleSignedInForm=()=>{
    setIsSignInForm(!IsSignInForm)

  }

  const [errorMessage,seterrorMessage]=useState(null);

  const email=useRef(null)
  const Password =useRef(null)
  const name=useRef("")





  const handleSignInButton=()=>{

   const message= emailvalidation(email.current.value,Password.current.value,name.current.value)
   seterrorMessage(message)


    console.log(email)
    console.log(Password)
    console.log(name)
    
  }




  return (
    <div className=''>  
    <Headre/>
   <div className='absolute'>
    <img  className=""src="https://assets.nflxext.com/ffe/siteui/vlv3/258d0f77-2241-4282-b613-8354a7675d1a/web/IN-en-20250721-TRIFECTA-perspective_cadc8408-df6e-4313-a05d-daa9dcac139f_large.jpg"/>
    </div>
    
    <form className='absolute bg-black text-white w-3/12 my-36 mx-auto left-1/2 transform -translate-x-1/2 bg-opacity-75' onSubmit={(e)=>e.preventDefault()}>
       <h1 className='font-bold mt-6 ml-5 text-2xl p-2'>{IsSignInForm? "Sign IN" : "Sign Up"}

       </h1>
       {!IsSignInForm &&  <input type='text' placeholder='Name' ref={name}
      className='mx-6 my-4 w-5/6 bg-slate-700 p-2 bg-opacity-85 text-white text-base focus:border-red-500 outline-none'></input>
    }
      <input type='text' placeholder='Email Adress' ref={email}
      className='mx-6 my-4 w-5/6 bg-slate-700 p-2 bg-opacity-85 text-white focus:border-red-500 outline-none text-base'></input>
  

       
      <input type='Password' placeholder='Password ' ref={Password}
      className='mx-6 my-4 w-5/6 bg-slate-700 p-2 bg-opacity-85 text-white text-base outline-none'></input>
      <p className="mx-6 font-bold text-xs text-red-600">{errorMessage}</p>

      <button
      className='mx-6 my-4 w-5/6 bg-red-600 p-1.5  text-white rounded-sm text-sm font-bold' onClick={handleSignInButton} >{IsSignInForm ?"Sign In":"Sign Up"}</button>
      <h2 className='font-light text-sm text-center'>OR</h2>
      <button
      className='mx-6 my-4 w-5/6 bg-slate-300 bg-opacity-35 rounded-sm text-white font-bold p-1.5 text-sm'>Use a SignIn Code</button>
      <span className='flex mx-6 my-1 p-2 text-sm' >{IsSignInForm ? "New to Netflix? " : "Already Login?"}<p className='font-bold cursor-pointer' onClick={toggleSignedInForm}> {IsSignInForm ?"sign up Now ":"Sign In"} </p></span>
      



    </form>

     
    </div>
  )
}

export default Login