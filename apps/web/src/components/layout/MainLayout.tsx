import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import ProfileSidebar from './ProfileSidebar';
import FriendsSidebar from './FriendsSidebar';
import MobileNav from './MobileNav';
import MobileHeader from './MobileHeader';

const MainLayout = () => {
    const [isLoaded, setIsLoaded] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    // Derive active tab from current path
    const getActiveTab = () => {
        const path = location.pathname.split('/')[1];
        return path || 'timeline';
    };

    const activeNav = getActiveTab();

    useEffect(() => {
        setIsLoaded(true);
    }, []);

    const handleNavChange = (id: string) => {
        navigate(`/${id}`);
    };

    return (
        <div className={`h-screen w-screen overflow-hidden bg-[#f0f2f5] flex flex-col transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
            {/* Mobile Header */}
            <MobileHeader currentView={activeNav} />
            
            {/* Main Layout */}
            <div className="flex-1 flex overflow-hidden">
                {/* Left Sidebar - Desktop */}
                <ProfileSidebar activeNav={activeNav} onNavChange={handleNavChange} />
                
                {/* Main Content Area - Renders the specific page */}
                <div className="flex-1 relative overflow-hidden">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={location.pathname}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.2 }}
                            className="h-full"
                        >
                            <Outlet />
                        </motion.div>
                    </AnimatePresence>
                </div>
                
                {/* Right Sidebar - Desktop (Only show on specific pages) */}
                 {activeNav !== 'chat' && activeNav !== 'calls' && activeNav !== 'friends' && activeNav !== 'settings' && (
                     <FriendsSidebar />
                 )}
            </div>

            {/* Mobile Bottom Nav */}
            <MobileNav activeTab={activeNav} onTabChange={handleNavChange} />
        </div>
    );
};

export default MainLayout;
