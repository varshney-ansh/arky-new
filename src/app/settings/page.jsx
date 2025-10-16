'use client'
import { Container, ResponsiveProvider, Stack, Button, Text, Tab } from "@wonderflow/react-components"
import Sidebar from "../../components/Sidebar/Sidebar";
import styles from './settings.module.css'
import { useState } from "react";
import "@wonderflow/react-components/core.css";
import "@wonderflow/themes";

const SettingsPage = () => {
    const [visible, setVisible] = useState(false);

    return (
        <ResponsiveProvider>
            <Container dimension="full" padding="false">
                <Stack className={styles.chatContainer} direction="row">
                    <Sidebar visible={visible} styles={styles} setVisible={setVisible} />
                    {/* Main Page  */}
                    <Stack style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100vh' }}>
                        <Stack className={styles.Navbar} direction="row" justify="space-between" align="center" vPadding={16} hPadding={24}>
                            <Button className={styles.mobileMenuIcon} onClick={() => setVisible(true)}><svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#a)" fillRule="evenodd" clipRule="evenodd"><path opacity=".5" d="M0 12a1 1 0 0 1 1-1h22a1 1 0 1 1 0 2H1a1 1 0 0 1-1-1Z" /><path d="M0 5a1 1 0 0 1 1-1h22a1 1 0 1 1 0 2H1a1 1 0 0 1-1-1Zm0 14a1 1 0 0 1 1-1h22a1 1 0 1 1 0 2H1a1 1 0 0 1-1-1Z" /></g><defs><clipPath id="a"><path fill="#fff" d="M0 0h24v24H0z" /></clipPath></defs></svg></Button>
                            <Text variant="heading-6" style={{ fontSize: '32px', display: 'flex', alignItems: 'center' }}>Arky</Text>
                        </Stack>
                        <Container dimension="full" padding="false" style={{ margin: '40px 0 20px 0' }}>
                            {/* sideMenu */}
                            <Stack hPadding={24}>
                                <Text variant="heading-3" style={{ marginBottom: '20px', fontSize: '20px' }}>Settings</Text>
                                <Tab orientation="vertical" defaultValue="1" className={styles.settingsTab}>
                                    <Tab.Panel value="1" label="Profile">
                                        <Container className={styles.TabContainer} dimension="full" padding="false">
                                            <Text variant="heading-5" style={{ marginBottom: '20px' }}>Profile</Text>
                                        </Container>
                                    </Tab.Panel>
                                    <Tab.Panel value="2" label="Account">Account</Tab.Panel>
                                    <Tab.Panel value="3" label="Billing">Billing</Tab.Panel>
                                    <Tab.Panel value="4" label="Privacy">Privacy</Tab.Panel>
                                </Tab>
                            </Stack>
                        </Container>
                    </Stack>
                </Stack>
            </Container>
        </ResponsiveProvider>
    );
}

export default SettingsPage;