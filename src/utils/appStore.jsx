import { configureStore } from "@reduxjs/toolkit"
import userReducer from "./userSlice.jsx"
import movieReducer from "./MovieSlice.jsx"
import gptReducer from "./GptSearchSlice.jsx"
import langReducer from "./langSlice.jsx"


const appStore = configureStore({

    reducer:{
        user:userReducer,
        movie:movieReducer,
        gptSearch:gptReducer,
        lang:langReducer

    }


})
export default appStore;