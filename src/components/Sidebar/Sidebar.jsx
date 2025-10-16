import { Stack, Text, Separator, Menu, Popover, Button, Avatar} from "@wonderflow/react-components";
import { useRouter } from "next/navigation";

const Sidebar = ({styles, visible, setVisible}) => {
    const router = useRouter();
    return (
        <Stack className={`${styles.sidebar} ${visible ? styles.mobileSidebar : ''}`} direction="column" justify="space-between" fill="false">
            <Stack className={styles.sidebarTop} hPadding={16} vPadding={16} direction="row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
                <span className={styles.brandLogo}>
                    <svg xmlns="http://www.w3.org/2000/svg" width={28} height={28} viewBox="0 0 258 258">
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
                    </svg>
                </span>
                <Button className={styles.mobileMenuIcon} onClick={() => setVisible(false)}><svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" clipRule="evenodd" d="M19.707 5.707a1 1 0 0 0-1.414-1.414L12 10.586 5.707 4.293a1 1 0 0 0-1.414 1.414L10.586 12l-6.293 6.293a1 1 0 1 0 1.414 1.414L12 13.414l6.293 6.293a1 1 0 0 0 1.414-1.414L13.414 12l6.293-6.293Z" /></svg></Button>
            </Stack>
            <Separator />
            <Stack className={styles.sidebarMiddle} direction="column" rowGap={8} vPadding={8} hPadding={8}>
                <Stack>
                    <Menu.Item onClick={() => router.push('/chat')} icon={<svg style={{ alignSelf: 'center' }} width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" clipRule="evenodd" d="M13 2a1 1 0 1 0-2 0v9H2a1 1 0 1 0 0 2h9v9a1 1 0 1 0 2 0v-9h9a1 1 0 1 0 0-2h-9V2Z" /></svg>}>
                        <Text variant="body-1">New Chat</Text>
                    </Menu.Item>
                    <Menu.Item icon={<svg style={{ alignSelf: 'center' }} width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_3205_2355)">
                            <path d="M23 2.5C22.173 2.5 21.5 1.827 21.5 1C21.5 0.448 21.052 0 20.5 0C19.948 0 19.5 0.448 19.5 1C19.5 1.827 18.827 2.5 18 2.5C17.448 2.5 17 2.948 17 3.5C17 4.052 17.448 4.5 18 4.5C18.827 4.5 19.5 5.173 19.5 6C19.5 6.552 19.948 7 20.5 7C21.052 7 21.5 6.552 21.5 6C21.5 5.173 22.173 4.5 23 4.5C23.552 4.5 24 4.052 24 3.5C24 2.948 23.552 2.5 23 2.5Z" stroke="currentColor" fill="transparent" />
                            <path d="M10 2.5C9.173 2.5 8.5 1.827 8.5 1C8.5 0.448 8.052 0 7.5 0C6.948 0 6.5 0.448 6.5 1C6.5 1.827 5.827 2.5 5 2.5C4.448 2.5 4 2.948 4 3.5C4 4.052 4.448 4.5 5 4.5C5.827 4.5 6.5 5.173 6.5 6C6.5 6.552 6.948 7 7.5 7C8.052 7 8.5 6.552 8.5 6C8.5 5.173 9.173 4.5 10 4.5C10.552 4.5 11 4.052 11 3.5C11 2.948 10.552 2.5 10 2.5Z" stroke="currentColor" fill="transparent" />
                            <path d="M18 17.5C18.827 17.5 19.5 18.173 19.5 19C19.5 19.552 19.948 20 20.5 20C21.052 20 21.5 19.552 21.5 19C21.5 18.173 22.173 17.5 23 17.5C23.552 17.5 24 17.052 24 16.5C24 15.948 23.552 15.5 23 15.5C22.173 15.5 21.5 14.827 21.5 14C21.5 13.448 21.052 13 20.5 13C19.948 13 19.5 13.448 19.5 14C19.5 14.827 18.827 15.5 18 15.5C17.448 15.5 17 15.948 17 16.5C17 17.052 17.448 17.5 18 17.5Z" stroke="currentColor" fill="transparent" />
                            <path d="M11 10L14 13M2 19L5 22L17 10L14 7L2 19Z" stroke="black" strokeWidth="2" strokeMiterlimit="10" />
                        </g>
                        <defs>
                            <clipPath id="clip0_3205_2355">
                                <rect width="24" height="24" fill="white" />
                            </clipPath>
                        </defs>
                    </svg>} >
                        <Text variant="body-1">Whiteboard</Text>
                    </Menu.Item>
                    <Menu.Item icon={<svg style={{ alignSelf: 'center' }} width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#a)" fillRule="evenodd" clipRule="evenodd"><path d="M12 5a1 1 0 0 1 1 1v5h5a1 1 0 1 1 0 2h-6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" /><path d="M18.836 2.143A12 12 0 0 0 0 12a1 1 0 0 0 2 0 10 10 0 1 1 2.647 6.783l3.014.84a1 1 0 1 0 .536-1.927l-5.683-1.584a.997.997 0 0 0-1.263.796.997.997 0 0 0-.004.31l.727 5.777a1 1 0 1 0 1.984-.25l-.261-2.076a12 12 0 1 0 15.14-18.526Z" /></g><defs><clipPath id="a"><path fill="#fff" d="M0 0h24v24H0z" /></clipPath></defs></svg>}>
                        <Text variant="body-1">Library</Text>
                    </Menu.Item>
                </Stack>
                <Stack hPadding={12} columnGap={2} rowGap={8} direction="column">
                    <Text variant="body-2" weight="medium">Chats</Text>
                    {/* Chat Items  */}
                    <Menu.Item className={`${styles.MenuWithNoIcon}`} icon={
                        <Popover trigger={<svg style={{ alignSelf: 'center', zIndex: 99 }} width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2Zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2Zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2Z" /></svg>}>
                            <Menu className={styles.popoverDiv}>
                                <Menu.Item icon={<svg style={{ alignSelf: 'center' }} width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" clipRule="evenodd" d="M1 5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V5Zm2 1v16h14V6H3Z" /><path fillRule="evenodd" clipRule="evenodd" d="M4 1a1 1 0 0 1 1-1h17a1 1 0 0 1 1 1v20a1 1 0 1 1-2 0V2H5a1 1 0 0 1-1-1Z" /></svg>}>Copy</Menu.Item>
                                <Menu.Item icon={<svg style={{ alignSelf: 'center' }} width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path opacity=".5" fillRule="evenodd" clipRule="evenodd" d="M1 8a1 1 0 0 1 1-1h5a1 1 0 0 1 0 2H3v12h14v-6a1 1 0 1 1 2 0v7a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V8Z" /><path fillRule="evenodd" clipRule="evenodd" d="M18.707 1.293a1 1 0 1 0-1.414 1.414L19.586 5H19A11 11 0 0 0 8 16a1 1 0 1 0 2 0 9 9 0 0 1 9-9h.586l-2.293 2.293a1 1 0 0 0 1.414 1.414l4-4A.997.997 0 0 0 23 6.003m-.286-.704Zm-4.007-4.006 4 4-4-4Z" /></svg>}>Share</Menu.Item>
                                <Menu.Item icon={<svg style={{ alignSelf: 'center' }} width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" clipRule="evenodd" d="M4 8a1 1 0 0 1 1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9a1 1 0 1 1 2 0v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V9a1 1 0 0 1 1-1Z" /><path opacity=".5" fillRule="evenodd" clipRule="evenodd" d="M12 11a1 1 0 0 1 1 1v6a1 1 0 1 1-2 0v-6a1 1 0 0 1 1-1Zm-4 0a1 1 0 0 1 1 1v6a1 1 0 1 1-2 0v-6a1 1 0 0 1 1-1Zm8 0a1 1 0 0 1 1 1v6a1 1 0 1 1-2 0v-6a1 1 0 0 1 1-1Z" /><path fillRule="evenodd" clipRule="evenodd" d="M8 0a1 1 0 0 0-1 1v3H1a1 1 0 0 0 0 2h22a1 1 0 1 0 0-2h-6V1a1 1 0 0 0-1-1H8Zm7 4V2H9v2h6Z" /></svg>}>Delete</Menu.Item>
                            </Menu>
                        </Popover>
                    } iconPosition="right">
                        <Text variant="body-1" textAlign="start" color="var(--dimmed-0)">Chat 1</Text>
                    </Menu.Item>
                </Stack>
            </Stack>
            <Stack className={styles.sidebarBottom} direction="column" hPadding={0}>
                <Separator />
                <Stack vPadding={0}>
                    <Menu.Item className={styles.profileMenu} icon={<Avatar size="small" />} iconPosition="left">
                        <Popover className={styles.profilePopOver} trigger={<Text variant="body-1">Ansh Varshney</Text>}>
                            <Menu className={styles.popoverDiv}>
                                <Menu.Item onClick={() => router.push('/settings')} icon={<svg style={{ alignSelf: 'center' }} width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#a)" fillRule="evenodd" clipRule="evenodd"><path d="M9 3a3 3 0 1 1 6 0v.523c.299.105.59.226.874.361l.369-.37a3 3 0 1 1 4.242 4.243l-.37.37c.136.283.257.574.362.873H21a3 3 0 1 1 0 6h-.523c-.105.299-.226.59-.361.874l.37.369a3 3 0 1 1-4.243 4.242l-.37-.37a8.942 8.942 0 0 1-.873.362V21a3 3 0 1 1-6 0v-.523a8.947 8.947 0 0 1-.874-.361l-.369.37a3 3 0 1 1-4.242-4.243l.37-.37A8.96 8.96 0 0 1 3.522 15H3a3 3 0 1 1 0-6h.523a8.96 8.96 0 0 1 .361-.874l-.37-.369a3 3 0 1 1 4.243-4.242l.37.37A8.96 8.96 0 0 1 9 3.522V3Zm3-1a1 1 0 0 0-1 1v1.262a1 1 0 0 1-.75.968 6.967 6.967 0 0 0-1.8.745 1 1 0 0 1-1.215-.154l-.892-.892a1 1 0 1 0-1.414 1.414l.892.892a1 1 0 0 1 .154 1.215 6.967 6.967 0 0 0-.745 1.8 1 1 0 0 1-.968.75H3a1 1 0 0 0 0 2h1.262a1 1 0 0 1 .968.75c.166.64.418 1.244.745 1.8a1 1 0 0 1-.154 1.215l-.892.892a1 1 0 1 0 1.414 1.414l.892-.892a1 1 0 0 1 1.215-.154c.555.327 1.159.58 1.8.745a1 1 0 0 1 .75.968V21a1 1 0 0 0 2 0v-1.262a1 1 0 0 1 .75-.968 6.969 6.969 0 0 0 1.8-.745 1 1 0 0 1 1.215.154l.892.892a1 1 0 1 0 1.414-1.414l-.892-.892a1 1 0 0 1-.154-1.216c.327-.554.58-1.158.745-1.799a1 1 0 0 1 .968-.75H21a1 1 0 0 0 0-2h-1.262a1 1 0 0 1-.968-.75 6.968 6.968 0 0 0-.745-1.8 1 1 0 0 1 .154-1.215l.892-.892a1 1 0 1 0-1.414-1.414l-.892.892a1 1 0 0 1-1.215.154 6.968 6.968 0 0 0-1.8-.745 1 1 0 0 1-.75-.968V3a1 1 0 0 0-1-1Z" /><path opacity=".5" d="M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm-4 2a4 4 0 1 1 8 0 4 4 0 0 1-8 0Z" /></g><defs><clipPath id="a"><path fill="#fff" d="M0 0h24v24H0z" /></clipPath></defs></svg>}>Settings</Menu.Item>
                                <Menu.Item icon={<svg style={{ alignSelf: 'center' }} width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path opacity=".5" fillRule="evenodd" clipRule="evenodd" d="M4 1a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v3a1 1 0 1 1-2 0V2H6v20h12v-2a1 1 0 1 1 2 0v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V1Z" /><path fillRule="evenodd" clipRule="evenodd" d="M17.707 7.293a1 1 0 1 0-1.414 1.414L18.586 11H8.929C8.416 11 8 11.448 8 12s.416 1 .929 1h9.657l-2.293 2.293a1 1 0 0 0 1.414 1.414l4-4a1 1 0 0 0 0-1.414l-4-4Z" /></svg>}>Logout</Menu.Item>
                            </Menu>
                        </Popover>
                    </Menu.Item>
                </Stack>
            </Stack>
        </Stack>
    )
}

export default Sidebar;