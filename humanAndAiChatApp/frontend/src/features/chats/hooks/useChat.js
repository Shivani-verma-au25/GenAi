import { sendMessage, getAllChatsOfUser, getMessagesOfChat, deleteChat } from "../apis/chat.api"
import { useDispatch } from "react-redux";
import { addNewMessageToChat, createNewChat, setChats, setCurrentChatId, setError, setLoading } from "../services/chat.slice"

export const useChat = () => {
    const dispatch = useDispatch();


    const handleSendMessageToAI = async (message, chatId) => {
        try {
            dispatch(setLoading(true));

            const response = await sendMessage(message, chatId);

            console.log("Response:", response);

            if (response.data?.success) {
                const { aiMessage, chat } = response.data;

                const activeChatId = chatId || chat._id;

                // Create a chat ONLY for the first message
                if (!chatId) {
                    dispatch(createNewChat({
                        chatId: chat._id,
                        title: response.data.chatTitle
                    }));
                }

                // Add user message
                dispatch(addNewMessageToChat({
                    chatId: activeChatId,
                    content: message,
                    role: "user"
                }));

                // Add AI response
                dispatch(addNewMessageToChat({
                    chatId: activeChatId,
                    content: aiMessage.content,
                    role: aiMessage.role
                }));

                dispatch(setCurrentChatId(activeChatId));
            }

            return response;

        } catch (error) {
            console.log("Error sending message:", error);
            dispatch(setError(error.response?.data?.error?.message));
            throw error;

        } finally {
            dispatch(setLoading(false));
        }
    };


    return {
        handleSendMessageToAI,
        // return all the chat related hooks and functions here or chat socket related functions
    }
}