import { createSlice } from '@reduxjs/toolkit'
import React from 'react'

const MovieSlice =createSlice({
    name:"movie",

    initialState:{
        nowplayingmovie:null,
        movieTrailer:null,
        popularMovie:null,
        topRatedMobie:null,
        upcoming:null,
        clickmovieTRAILER:null,
    },
    reducers:{
        addMovie:(state,action)=>{
            state.nowplayingmovie = action.payload

        },
        MovieTrailer:(state,action)=>{
            state.movieTrailer=action.payload
        },
         PopMovie:(state,action)=>{
            state.popularMovie=action.payload
        },
        TopMovie:(state,action)=>{
            state.topRatedMobie=action.payload
        },
        UpComeMovie:(state,action)=>{
            state.upcoming=action.payload
        },
        
        TrailerClickmovie:(state,action)=>{
            state.clickmovieTRAILER=action.payload
        }
        
        
        
    }
})
export const {addMovie,MovieTrailer,PopMovie,TopMovie,UpComeMovie,TrailerClickmovie}=MovieSlice.actions;

export default MovieSlice.reducer;