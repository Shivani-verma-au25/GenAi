import { createSlice } from "@reduxjs/toolkit"

const chatSlice = createSlice({
    name: "chat",
    initialState: {
        chats: {},
        currentChatId: null,
        isLoading: false,
        error: null
    },

    reducers: {
        // createNewChat: (state, action) => {
        //     const { chatId, title } = action.payload;
        //     state.chats[chatId] = {
        //         id: chatId,
        //         title,
        //         messages: [],
        //         lastUpdated: new Date().toISOString()
        //     }
        // },

        createNewChat: (state, action) => {
            const { chatId, title } = action.payload;

            state.chats[chatId] = {
                id: chatId,
                title,
                messages: [],
                lastUpdated: new Date().toISOString()
            };

            state.currentChatId = chatId;
        },

        // setChats: (state, action) => {
        //     state.chats = action.payload;
        // },

        setChats: (state, action) => {
            state.chats = {};

            action.payload.forEach((chat) => {
                state.chats[chat._id] = {
                    id: chat._id,
                    title: chat.title,
                    messages: chat.messages || [],
                    lastUpdated: chat.lastUpdated || chat.updatedAt
                };
            });
        },

        setMessagesForChat: (state, action) => {
            const { chatId, messages } = action.payload;

            if (state.chats[chatId]) {
                state.chats[chatId].messages = messages;
            }
        },

        addNewMessageToChat: (state, action) => {
            const { chatId, content, role } = action.payload;

            const chat = state.chats[chatId];

            if (!chat) {
                return;
            }

            chat.messages.push({
                content,
                role
            });

            chat.lastUpdated = new Date().toISOString();
        },

        setCurrentChatId: (state, action) => {
            state.currentChatId = action.payload
        },
        setLoading: (state, action) => {
            state.isLoading = action.payload
        },
        setError: (state, action) => {
            state.error = action.payload
        }
    }

})

export const { setChats, setCurrentChatId, setError, setLoading, createNewChat, addNewMessageToChat , setMessagesForChat} = chatSlice.actions;
export default chatSlice.reducer