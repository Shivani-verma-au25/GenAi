import {createSlice} from "@reduxjs/toolkit"

const chatSlice = createSlice({
    name:"chat",
    initialState:{
        chats : {},
        currentChatId : null,
        isLoading : false,
        error  : null
    },

    reducers:{
        createNewChat : (state ,action)=>{
            const{chatId ,title} = action.payload;
            state.chats[chatId] = {
                id:chatId,
                title,
                messages:[],
                lastUpdated : new Date().toISOString()
            }
        },
        setChats :(state ,action) =>{
            state.chats = action.payload;
        },

        addNewMessageToChat : (state ,action)=>{
            const {chatId , content , role} = action.payload;
            state.chats = state.chats.map((chat)=>{ 
                if(chat._id === chatId){
                    return {
                        ...chat,
                        messages : [...chat.messages , {content , role}],
                        lastUpdated : new Date().toISOString()
                    }
                }
            })
        },

        setCurrentChatId : (state ,action)=>{
            state.currentChatId = action.payload
        },
        setLoading : (state ,action)=>{
            state.isLoading = action.payload
        },
        setError :(state,action)=>{
            state.error = action.payload
        }
    }

})

export const {setChats ,setCurrentChatId ,setError ,setLoading ,createNewChat ,addNewMessageToChat}  = chatSlice.actions;
export default chatSlice.reducer