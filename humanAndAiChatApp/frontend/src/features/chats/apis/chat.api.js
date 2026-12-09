import axios from "axios"


const axiosInstance = axios.create({
    baseURL : 'http://localhost:8000/api',
    withCredentials : true
});

// user send message api
export const sendMessage = async(message ,chatId)=>{
    const response = await axiosInstance.post(`/ai-chat/response`,{message,chatId});
    return response;
}

// get all chats of user api
export const getAllChatsOfUser = async()=>{
    const response = await axiosInstance.get(`/get-all-chats`);
    return response.data;
};

// get all messages of a chat api
export const getMessagesOfChat = async(chatId)=>{
    const response = await axiosInstance.get(`/${chatId}/messages`);
    return response;
};

// delete chat api
export const deleteChat = async(chatId)=>{
    const response = await axiosInstance.delete(`/delete/${chatId}`);
    return response;
}