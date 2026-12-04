import { sendMessage, getAllChatsOfUser, getMessagesOfChat, deleteChat } from "../apis/chat.api"
import { useDispatch } from "react-redux";
import { addNewMessageToChat, createNewChat, setChats, setCurrentChatId, setError, setLoading } from "../services/chat.slice"

export const useChat = () => {
    const dispatch = useDispatch();

    const handleSendMessageToAI = async (message, chatId) => {
        try {
            dispatch(setLoading(true));
            const response  =  await sendMessage(message , chatId);
            console.log("response send message hook", response);
            // const {chat , aiMessage} = response?.data;
            // console.log("chat in send message hook", chat , aiMessage);
            // if(response.data?.success){
            //     // update the chat state with the new message
            //     dispatch(createNewChat({chatId: chat._id, title: chat.title}));
            //     dispatch(addNewMessageToChat({chatId: chat._id, content: message, role: "user"}));
            //     dispatch(addNewMessageToChat({chatId: chat._id, content: aiMessage.content, role: aiMessage.role}));
            //     dispatch(setCurrentChatId(chat._id));
            // }

            // return response;
        } catch (error) {
            console.log("error send message hook", error?.message);
            dispatch(setError(error.response?.data?.error?.message));    
            throw error;
        } finally {
            dispatch(setLoading(false))
        }

    }

    return {
        handleSendMessageToAI,
        // return all the chat related hooks and functions here or chat socket related functions
    }
}