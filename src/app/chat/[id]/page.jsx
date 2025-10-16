import ChatPageComponent from "../../../clientComponents/chatPage/chatPage";

const ChatPage = async({ params }) =>{
    const {id} = await params;
    return (
        <ChatPageComponent chatId={id} />
    )
}

export default ChatPage;