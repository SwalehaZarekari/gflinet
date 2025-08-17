import { GoogleGenerativeAI } from "@google/generative-ai";


const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
// Or process.env.REACT_APP_GEMINI_API_KEY for CRA
export default genAI;
