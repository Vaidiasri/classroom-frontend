import { GitHubBanner, Refine } from "@refinedev/core";
import { DevtoolsPanel, DevtoolsProvider } from "@refinedev/devtools";
import { RefineKbar, RefineKbarProvider } from "@refinedev/kbar";
import routerProvider, {
    DocumentTitleHandler,
    UnsavedChangesNotifier,
} from "@refinedev/react-router";
import { BrowserRouter, Outlet, Route, Routes } from "react-router";
import "./App.css";
import { Toaster } from "./components/refine-ui/notification/toaster";
import { useNotificationProvider } from "./components/refine-ui/notification/use-notification-provider";
import { ThemeProvider } from "./components/refine-ui/theme/theme-provider";
import { dataProvider } from "./providers/data";
import Dashboard from "@/pages/dashboard.tsx";
import SubjectLists from "@/pages/subjects/list.tsx";
import {BookOpenIcon, Home} from "lucide-react";
import { Layout } from "@/components/refine-ui/layout/layout.tsx";
import SubjectsCreate from "@/pages/subjects/SubjectsCreate.tsx";

function App() {
    return (
        <BrowserRouter>
            {/*<GitHubBanner />*/}
            <RefineKbarProvider>
                <ThemeProvider>
                    <DevtoolsProvider>
                        <Refine
                            dataProvider={dataProvider}
                            notificationProvider={useNotificationProvider()}
                            routerProvider={routerProvider}
                            resources={[
                                {
                                    name: "dashboard",
                                    list: "/",
                                    meta: { label: "Home", icon: <Home /> },
                                },
                                {
                                    name:"subjects",
                                    list:"/subjects",
                                    create:"/subjects/create",
                                    meta:{label:"Subject",icon:<BookOpenIcon/>}
                                }
                            ]}
                            options={{
                                syncWithLocation: true,
                                warnWhenUnsavedChanges: true,
                                projectId: "U7yOmB-GEaQ3h-fSIGGC",
                            }}
                        >
                            <Routes>
                                {/* Layout wrapper — sab routes iske andar nested honge */}
                                <Route element={<Layout><Outlet /></Layout>}>
                                    <Route path="/" element={<Dashboard />} />
                                    <Route path="subjects">
                                        <Route index element={<SubjectLists/>}/>
                                        <Route path="create" element={<SubjectsCreate/>}/>
                                    </Route>
                                </Route>
                            </Routes>
                            <Toaster />
                            <RefineKbar />
                            <UnsavedChangesNotifier />
                            <DocumentTitleHandler />
                        </Refine>
                        <DevtoolsPanel />
                    </DevtoolsProvider>
                </ThemeProvider>
            </RefineKbarProvider>
        </BrowserRouter>
    );
}

export default App;