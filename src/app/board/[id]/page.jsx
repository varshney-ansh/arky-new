import BoardPage from "../../../clientComponents/BoardPage/BoardPage";

const WhiteboardPage = async ({ params }) => {
    const { id } = await params;
    return (
        <BoardPage boardId={id} />
    )
}

export default WhiteboardPage;  