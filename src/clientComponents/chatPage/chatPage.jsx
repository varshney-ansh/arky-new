'use client'
import { Container, ResponsiveProvider, Stack, Text, Button, Textfield, IconButton, ToggleButton } from "@wonderflow/react-components";
import "@wonderflow/react-components/core.css";
import "@wonderflow/themes";
import styles from './chat.module.css'
import { useState } from "react";
import Sidebar from "../../components/Sidebar/Sidebar";

const ChatPageComponent = ({ chatId }) => {
    const [visible, setVisible] = useState(false);

    return (
        <ResponsiveProvider>
            <Container dimension="full" padding="false">
                <Stack className={styles.chatContainer} direction="row">
                    {/* Sidebar */}
                    <Sidebar visible={visible} styles={styles} setVisible={setVisible} />
                    {/* Main Page  */}
                    <Stack style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100vh' }}>
                        <Stack className={styles.Navbar} direction="row" justify="space-between" align="center" vPadding={16} hPadding={16}>
                            <Button className={styles.mobileMenuIcon} onClick={() => setVisible(true)}><svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#a)" fillRule="evenodd" clipRule="evenodd"><path opacity=".5" d="M0 12a1 1 0 0 1 1-1h22a1 1 0 1 1 0 2H1a1 1 0 0 1-1-1Z" /><path d="M0 5a1 1 0 0 1 1-1h22a1 1 0 1 1 0 2H1a1 1 0 0 1-1-1Zm0 14a1 1 0 0 1 1-1h22a1 1 0 1 1 0 2H1a1 1 0 0 1-1-1Z" /></g><defs><clipPath id="a"><path fill="#fff" d="M0 0h24v24H0z" /></clipPath></defs></svg></Button>
                            <Text variant="heading-6" style={{ fontSize: '32px', display: 'flex', alignItems: 'center' }}>Arky</Text>
                        </Stack>
                        <Stack className={styles.chatbox} direction="column" style={{ flex: 1, overflow: 'hidden' }}>
                            {chatId && <Stack className={styles.chatboxMessages} direction="column" columnGap={24} rowGap={16}>
                                {/* // User message */}
                                <Stack style={{ flexGrow: 0, alignItems: 'flex-end' }} className={styles.userMessageContainer}>
                                    <Text className={styles.userMessage} variant="body-1">Hello, Arky!</Text>
                                </Stack>
                                {/* // AI bot Message */}
                                <Stack style={{ flexGrow: 0 }} className={styles.botMessage}>
                                    <IconButton className={styles.botAvatar}
                                        icon={<svg style={{ fill: 'var(--dimmed-9)', width: '24px', height: '24px' }} xmlns="http://www.w3.org/2000/svg" width={28} height={28} viewBox="0 0 258 258">
                                            <path fillRule="evenodd" clipRule="evenodd" d="M128.086 126.546L102.504 27.1546L129.914 2L155.496 27.1546L139.05 88.5072L129.914 126.546H128.086Z" fill="black" />
                                            <path d="M130.523 135.135L128.695 131.454L101.894 229.618L129.914 256L154.887 229.618L145.751 200.783L139.05 170.72L131.132 137.589L130.523 135.135Z" fill="black" />
                                            <path d="M140.878 135.749L132.35 129L131.741 129.614L130.586 130.777L181.688 219.188H218.235V181.763L156.715 144.952L140.878 135.749Z" fill="black" />
                                            <path d="M145.751 125.319L132.35 127.773L130.523 127.159L131.741 128.386V129.614L132.35 129L229.199 155.382L256 129.614L229.199 103.232L145.751 125.319Z" fill="black" />
                                            <path d="M181.688 38.8116L130.523 126.546H132.35L148.796 117.343L218.235 77.4638V38.8116H181.688Z" fill="black" />
                                            <path d="M39.1559 219.188H77.53V216.734L121.386 142.498L124.432 138.203L126.868 133.908L128.086 131.454H125.21L39.1559 181.763V219.188Z" fill="black" />
                                            <path d="M28.801 155.382L126.259 129.614V128.386L28.801 103.232L2 129.614L28.801 155.382Z" fill="black" />
                                            <path d="M120.168 124.092L126.259 127.159L126.868 126.853L128.086 126.546L77.53 38.8116H39.1559V77.4638L120.168 124.092Z" fill="black" />
                                            <path d="M128.086 126.546L102.504 27.1546L129.914 2L155.496 27.1546L139.05 88.5072L129.914 126.546H128.086ZM128.086 126.546L77.53 38.8116H39.1559V77.4638L120.168 124.092L126.259 127.159M128.086 126.546L126.868 126.853M132.35 129L229.199 155.382L256 129.614L229.199 103.232L145.751 125.319L132.35 127.773L130.523 127.159L131.741 128.386M132.35 129L140.878 135.749L156.715 144.952L218.235 181.763V219.188H181.688L130.586 130.777M132.35 129L131.741 129.614M132.35 129L130.586 130.777M131.741 128.386V129.614M131.741 128.386H130.523L129.914 127.773V127.159H128.695L130.523 135.135M131.741 129.614L130.586 130.777M130.523 135.135L131.132 137.589L139.05 170.72L145.751 200.783L154.887 229.618L129.914 256L101.894 229.618L128.695 131.454M130.523 135.135L128.695 131.454M128.695 131.454L77.53 219.188M77.53 219.188H39.1559M77.53 219.188V216.734L121.386 142.498L124.432 138.203L126.868 133.908M39.1559 219.188V181.763L125.21 131.454M39.1559 219.188L76.3118 216.734M126.259 130.841V129.614M126.259 130.841L128.086 130.227M126.259 130.841L125.21 131.454M126.259 129.614L28.801 155.382L2 129.614L28.801 103.232L126.259 128.386M126.259 129.614L128.086 130.227M126.259 129.614V128.386M126.259 128.386V127.159M126.259 127.159L126.868 126.853M128.086 130.227V131.454M130.586 130.777L129.914 131.454V129.614L130.586 130.777ZM128.086 131.454H125.21M128.086 131.454L126.868 133.908M126.868 133.908L125.21 131.454M126.868 126.546H127.477L126.868 126.853M181.688 38.8116L130.523 126.546H132.35L148.796 117.343L218.235 77.4638V38.8116H181.688Z" stroke="black" strokeWidth="2" />
                                            <path d="M126.868 127.773H128.086V129H126.868V127.773Z" fill="black" stroke="black" />
                                        </svg>}
                                    />
                                    <Text className={styles.botMessageContainer} variant="body-1">Hello! How can I assist you today?</Text>
                                    <Stack className={styles.BotMessageOptions} direction="row" spacing={12} style={{flexGrow: 0, paddingLeft: '.5rem'}}>
                                        <ToggleButton className={styles.botMessageOption} pressedIcon={<svg width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#a)"><path fillRule="evenodd" clipRule="evenodd" d="M9 6h5a1.937 1.937 0 0 1 1.9 2.4l-1 5.2A2.908 2.908 0 0 1 12 16H4V7l3-7a1.89 1.89 0 0 1 2 2v4ZM1 7h1v9H1a.946.946 0 0 1-1-1V8a.945.945 0 0 1 1-1Z"/></g><defs><clipPath id="a"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></svg>} restingIcon={<svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#a)" fillRule="evenodd" clipRule="evenodd"><path d="M0 12a1 1 0 0 1 1-1h5a1 1 0 1 1 0 2H2v9h4a1 1 0 1 1 0 2H1a1 1 0 0 1-1-1V12Z"/><path d="M8.035.737A1 1 0 0 1 9 0a4 4 0 0 1 4 4v5h6.5a4 4 0 0 1 3.953 4.608l-1.077 7A4 4 0 0 1 18.427 24H6a1 1 0 0 1-1-1V12a1 1 0 0 1 .035-.263l3-11Zm1.692 1.4L7 12.134V22h11.425a2 2 0 0 0 1.975-1.696l1.077-7A2 2 0 0 0 19.5 11H12a1 1 0 0 1-1-1V4a2 2 0 0 0-1.273-1.863Z"/></g><defs><clipPath id="a"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></svg>} />
                                        <ToggleButton className={styles.botMessageOption} pressedIcon ={<svg width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path d="M10 4H2c-.6 0-1 .4-1 1v10c0 .6.4 1 1 1h8c.6 0 1-.4 1-1V5c0-.6-.4-1-1-1Z"/><path d="M14 0H4v2h9v11h2V1c0-.6-.4-1-1-1Z"/></svg>} restingIcon={<svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" clipRule="evenodd" d="M1 5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V5Zm2 1v16h14V6H3Z"/><path fillRule="evenodd" clipRule="evenodd" d="M4 1a1 1 0 0 1 1-1h17a1 1 0 0 1 1 1v20a1 1 0 1 1-2 0V2H5a1 1 0 0 1-1-1Z"/></svg>} />
                                        <ToggleButton className={styles.botMessageOption} pressedIcon={<svg width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#a)"><path fillRule="evenodd" clipRule="evenodd" d="M4 10c0-4.5 2.8-7 6-7V0l6 5-6 5V7c-3.6 0-4.9 1.3-6 3Zm-3 6h14c.6 0 1-.4 1-1V9h-2v5H2V4h2V2H1c-.6 0-1 .4-1 1v12c0 .6.4 1 1 1Z"/></g><defs><clipPath id="a"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></svg>} restingIcon={<svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" clipRule="evenodd" d="M1 8a1 1 0 0 1 1-1h5a1 1 0 0 1 0 2H3v12h14v-6a1 1 0 1 1 2 0v7a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V8Z"/><path fillRule="evenodd" clipRule="evenodd" d="M18.707 1.293a1 1 0 1 0-1.414 1.414L19.586 5H19A11 11 0 0 0 8 16a1 1 0 1 0 2 0 9 9 0 0 1 9-9h.586l-2.293 2.293a1 1 0 0 0 1.414 1.414l4-4A.997.997 0 0 0 23 6.003m-.286-.704Zm-4.007-4.006 4 4Z"/></svg>} />
                                    </Stack>
                                </Stack>
                                
                            </Stack>}
                            {!chatId && <Stack className={styles.WhenNoChatsBox} direction="column" columnGap={36}>
                                <Text variant="heading-4">Hello, Ansh</Text>
                                <Text variant="subtitle-2">What should we do today?</Text>
                            </Stack>}
                            <Stack className={styles.chatboxInputWrapper}>
                                <Stack className={styles.chatboxInput} direction="row">
                                    <Textfield type="text" placeholder="Ask Arky" />
                                    <ToggleButton className={styles.sendButton}
                                        restingIcon={<svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M8.182 11.749 2 8.897 22 2l-6.897 20-4.137-8.966 4.137-4.137" fill="transparent" stroke="currentcolor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                                        pressedIcon={<svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" clipRule="evenodd" d="M10 21V3a1 1 0 0 0-2 0v18a1 1 0 1 0 2 0Zm7 0V3a1 1 0 1 0-2 0v18a1 1 0 1 0 2 0Z" /></svg>}
                                    />
                                </Stack>
                            </Stack>
                        </Stack>
                    </Stack>
                </Stack>
            </Container>
        </ResponsiveProvider>
    )
}

export default ChatPageComponent;