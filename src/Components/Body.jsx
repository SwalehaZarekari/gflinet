import React from 'react'
import Login from './Login'
import Browse from './Browse'
import { createBrowserRouter } from 'react-router-dom'
import { RouterProvider } from 'react-router-dom'
import ClickMovieTrailer from './ClickMovieTrailer'


const Body = () => {


    const appRouter=createBrowserRouter([
        
      {  path:"/",
        element:<Login/>
    },
    {
    path:"/Browse",
    element:<Browse/>
    },
    {
      path:"/trailer",
      element:<ClickMovieTrailer/>

    }
]
)







  return (
    <>
    <RouterProvider router={appRouter}/>

    </>
    
  )
}

export default Body