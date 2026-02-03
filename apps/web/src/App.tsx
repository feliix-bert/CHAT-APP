import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import MainLayout from './components/layout/MainLayout';
import TimelinePage from './pages/timeline/TimelinePage';
import ChatPage from './pages/chat/ChatPage';
import FriendsPage from './pages/friends/FriendsPage';
import CallsPage from './pages/calls/CallsPage';
import SettingsPage from './pages/settings/SettingsPage';

function App() {
    const { isLoading, loadSession } = useAuthStore();

    // Load session on app mount
    useEffect(() => {
        loadSession();
    }, [loadSession]);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading...</p>
                </div>
            </div>
        );
    }

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<MainLayout />}>
                    <Route index element={<Navigate to="/timeline" replace />} />
                    <Route path="timeline" element={<TimelinePage />} />
                    <Route path="chat" element={<ChatPage />} />
                    <Route path="friends" element={<FriendsPage />} />
                    <Route path="calls" element={<CallsPage />} />
                    <Route path="settings" element={<SettingsPage />} />
                    <Route path="*" element={<Navigate to="/timeline" replace />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;

