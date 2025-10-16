import ChatPageComponent from "../../../../clientComponents/chatPage/chatPage"

const ChatComponent = async({params}) =>{
    const { id } = await params;
    return(
        <ChatPageComponent chatId={id} />
    )
}

export default ChatComponent;