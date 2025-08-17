import { createSlice } from '@reduxjs/toolkit'


const GptSearchSlice = createSlice({
    name:"gptSearch",
    initialState:{
        showGptbutton:false,
        moviename:null,
        moviresult:null,


    },
    reducers: {
        HandleButton:(state)=>{
            state.showGptbutton =!state.showGptbutton
        },

        addGptMovieResult:(state,action)=>{
            const {moviename,moviresult}=action.payload
            state.moviename=moviename;
            state.moviresult=moviresult;

        
        }

        
       

    }
})



export const{HandleButton,addGptMovieResult}=GptSearchSlice.actions 

export default GptSearchSlice.reducer;
