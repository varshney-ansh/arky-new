import WhiteBoard from "../../../../components/whiteboard/Whiteboard";

const BoardContent = async({params}) =>{
    const { id } = await params;
    return(
        <WhiteBoard boardId={id} />
    )
}

export default BoardContent;