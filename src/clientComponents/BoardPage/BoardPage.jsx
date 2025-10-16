'use client'
import { Container, ResponsiveProvider, Stack } from "@wonderflow/react-components";
import WhiteBoard from "../../components/whiteboard/Whiteboard";
import { ReactFlowProvider } from "@xyflow/react";
import './board-tailwind.css'
// import "@wonderflow/react-components/core.css";
import SidePanel from '../../components/whiteboard/SidePanel/SidePanel';
// import "@wonderflow/themes";
import styles from './BoardPage.module.css'

const BoardPage = ({ boardId }) => {
    return (
        <ResponsiveProvider>
            <Container>
                <Stack id="board-container" rowGap={32} vPadding={16} direction="column" hAlign="center" >
                    <ReactFlowProvider>
                        <div className={styles.sidepanel}>
                            <SidePanel />
                        </div>
                        <WhiteBoard />
                    </ReactFlowProvider>
                </Stack>
            </Container>
        </ResponsiveProvider>
    )
}

export default BoardPage;