import axios from "axios"


const axiosInstance = axios.create({
    baseURL : 'http//:localhost:8000',
    withCredentials : true
});

// user send message api
export const sendMessage = async(message ,chatId)=>{
    const response = await axiosInstance.post(`/api/ai-chat/response`, {message,chatId});
    return response;
}

// get all chats of user api
export const getAllChatsOfUser = async()=>{
    const response = await axiosInstance.get(`/api/get-all-chats`);
    return response;
};

// get all messages of a chat api
export const getMessagesOfChat = async(chatId)=>{
    const response = await axiosInstance.get(`/api/${chatId}/messages`);
    return response;
};

// delete chat api
export const deleteChat = async(chatId)=>{
    const response = await axiosInstance.delete(`/api/delete/${chatId}`);
    return response;
}