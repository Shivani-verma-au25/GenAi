import { configureStore } from "@reduxjs/toolkit";
import chatReducer from './features/chats/services/chat.slice'
import authReducer from "./features/auth/services/auth.slice"

export const store = configureStore({
    reducer:{
        auth : authReducer,
        chat : chatReducer
        
    }
})