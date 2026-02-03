import React from 'react';

interface ProfileSidebarProps {
    activeNav: string;
    onNavChange: (id: string) => void;
}

const ProfileSidebar: React.FC<ProfileSidebarProps> = ({ activeNav, onNavChange }) => {
    const navItems = [
        { id: 'timeline', icon: 'home', label: 'Timeline', filled: true },
        { id: 'explore', icon: 'explore', label: 'Explore' },
        { id: 'chat', icon: 'chat_bubble', label: 'Chat', badge: 3 },
        { id: 'calls', icon: 'call', label: 'Calls' }, // Added Calls
        { id: 'friends', icon: 'group', label: 'Friends' }, // Added Friends for desktop
        { id: 'saved', icon: 'bookmark', label: 'Saved' },
        { id: 'settings', icon: 'settings', label: 'Settings' },
    ];

    return (
        <aside className="hidden lg:flex flex-col w-[280px] bg-white border-r border-gray-100 h-full shrink-0">
            {/* Brand Logo */}
            <div className="p-6 border-b border-gray-50">
                <div className="flex items-center gap-2">
                    <div className="w-9 h-9 bg-[#06C755] text-white rounded-xl flex items-center justify-center shadow-lg shadow-green-500/20 animate-fade-in">
                        <span className="font-bold text-lg">N</span>
                    </div>
                    <h1 className="text-xl font-bold tracking-tight text-slate-800">
                        Ngobrol<span className="text-[#06C755]">.in</span>
                    </h1>
                </div>
            </div>

            {/* User Profile */}
            <div className="p-6 flex flex-col items-center text-center border-b border-gray-50 animate-slide-up">
                <div className="relative group cursor-pointer">
                    <div 
                        className="w-20 h-20 rounded-full bg-cover bg-center ring-4 ring-gray-100 group-hover:ring-[#06C755]/30 transition-all duration-300 group-hover:scale-105"
                        style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB54j1Mf6dCWrlkNcHxn0jrhoDY50hIs-yvs-niUjgJUTPymC8SFhf7R-9I3hhzeGOnm1uskW9RPu6oVWOMjfhWRdew72c1Mg5jSMjiFX_Isu7YkRztKNsPn2-xIDJXedwA0EEvvYBdGvRj8ow_wN5pTvVMU-jTFcriAp0OxIY1Q1oS3DrcpgDGMOkVsyTbG6USkcloaXagWNwe6YLJ0SOMtNm5yzTkwwBnQk-tO4M7jHpJBIt1e1_S0Q0M8y8ULdJ5dAg7ILyRY8U")' }}
                    />
                    <div className="absolute bottom-1 right-1 w-4 h-4 bg-[#06C755] rounded-full border-2 border-white animate-pulse-soft"></div>
                </div>
                <h2 className="mt-4 font-bold text-gray-900">Alex Rivera</h2>
                <p className="text-sm text-gray-500">@alexrivera</p>
                
                {/* Stats */}
                <div className="flex justify-center gap-6 mt-4 pt-4 border-t border-gray-100 w-full">
                    <div className="text-center hover:scale-110 transition-transform cursor-pointer">
                        <div className="font-bold text-gray-900">245</div>
                        <div className="text-xs text-gray-500 uppercase tracking-wider">Posts</div>
                    </div>
                    <div className="text-center hover:scale-110 transition-transform cursor-pointer">
                        <div className="font-bold text-gray-900">12k</div>
                        <div className="text-xs text-gray-500 uppercase tracking-wider">Followers</div>
                    </div>
                    <div className="text-center hover:scale-110 transition-transform cursor-pointer">
                        <div className="font-bold text-gray-900">840</div>
                        <div className="text-xs text-gray-500 uppercase tracking-wider">Following</div>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 custom-scrollbar-thin">
                <ul className="space-y-1">
                    {navItems.map((item, index) => (
                        <li 
                            key={item.id}
                            className="animate-slide-in"
                            style={{ animationDelay: `${index * 50}ms` }}
                        >
                            <button
                                onClick={() => onNavChange(item.id)}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group relative overflow-hidden
                                    ${activeNav === item.id 
                                        ? 'bg-[#06C755]/10 text-[#06C755]' 
                                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                    }`}
                            >
                                {activeNav === item.id && (
                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-[#06C755] rounded-r-full animate-scale-x"></div>
                                )}
                                <span className={`material-symbols-outlined text-[22px] transition-transform group-hover:scale-110
                                    ${activeNav === item.id && item.filled ? 'material-symbols-filled' : ''}`}>
                                    {item.icon}
                                </span>
                                <span className="font-medium">{item.label}</span>
                                {item.badge && (
                                    <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full animate-bounce-soft">
                                        {item.badge}
                                    </span>
                                )}
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Create Post and Logout */}
            <div className="p-4 border-t border-gray-50 flex flex-col gap-2">
                <button className="w-full flex items-center justify-center gap-2 bg-[#06C755] hover:bg-[#05b34c] text-white font-bold py-3.5 px-6 rounded-xl transition-all duration-300 shadow-lg shadow-green-500/25 hover:shadow-green-500/40 hover:scale-[1.02] active:scale-[0.98] group">
                    <span className="material-symbols-outlined text-[20px] group-hover:rotate-90 transition-transform duration-300">add</span>
                    <span>Create Post</span>
                </button>
                <button 
                    className="w-full flex items-center justify-center gap-2 text-gray-500 hover:text-red-500 hover:bg-red-50 font-medium py-2 px-6 rounded-xl transition-all duration-300"
                >
                    <span className="material-symbols-outlined text-[20px]">logout</span>
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default ProfileSidebar;
