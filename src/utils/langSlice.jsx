import { createSlice } from '@reduxjs/toolkit'


const langSlice = createSlice({
    name:"lang",
    initialState:{
        changelang:"en"
    },
    reducers: {
        SelectLang:(state,action)=>{
            state.changelang=action.payload
        }    }
})



export const{SelectLang}=langSlice.actions 

export default langSlice.reducer;