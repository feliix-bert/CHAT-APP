import React from 'react';

// ==================== MOBILE BOTTOM NAV ====================
interface MobileNavProps {
    activeTab: string;
    onTabChange: (id: string) => void;
}

const MobileNav: React.FC<MobileNavProps> = ({ activeTab, onTabChange }) => {
    const navItems = [
        { id: 'timeline', icon: 'home', label: 'Home' },
        { id: 'explore', icon: 'explore', label: 'Explore' },
        { id: 'create', icon: 'add_circle', label: 'Post', isCreate: true },
        { id: 'chat', icon: 'chat_bubble', label: 'Chat', badge: 3 },
        { id: 'profile', icon: 'person', label: 'Profile' },
    ];

    return (
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-1 z-50">
            <div className="flex justify-around items-center">
                {navItems.map((item) => (
                    <button 
                        key={item.id}
                        onClick={() => !item.isCreate && onTabChange(item.id)}
                        className={`relative flex flex-col items-center justify-center py-2 px-4 rounded-xl transition-all
                            ${item.isCreate ? '' : activeTab === item.id ? 'text-[#06C755]' : 'text-gray-500'}`}
                    >
                        {item.isCreate ? (
                            <div className="w-12 h-12 -mt-6 bg-[#06C755] rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined text-white text-[28px]">{item.icon}</span>
                            </div>
                        ) : (
                            <>
                                <span className={`material-symbols-outlined text-[24px] 
                                    ${activeTab === item.id ? 'material-symbols-filled' : ''}`}>
                                    {item.icon}
                                </span>
                                <span className="text-[10px] mt-0.5">{item.label}</span>
                                {item.badge && (
                                    <span className="absolute top-1 right-2 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center animate-bounce-soft">
                                        {item.badge}
                                    </span>
                                )}
                            </>
                        )}
                    </button>
                ))}
            </div>
        </nav>
    );
};

export default MobileNav;
