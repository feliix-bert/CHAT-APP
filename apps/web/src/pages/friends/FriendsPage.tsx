

const FriendsPage = () => {
    const friendSections = {
        'A': [
            { name: 'Alex Johnson', status: 'Available', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop' },
            { name: 'Amanda Smith', status: 'In a meeting', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
        ],
        'B': [
            { name: 'Ben Williams', status: 'Gym time 🏋️', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop' },
        ]
    };

    return (
        <main className="flex-1 flex flex-col h-full bg-white overflow-hidden">
            {/* Header */}
            <header className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                <h1 className="text-xl font-bold text-gray-900">Friends</h1>
                <div className="flex gap-2">
                    <button className="p-2 hover:bg-gray-50 rounded-full text-gray-600">
                        <span className="material-symbols-outlined">person_add</span>
                    </button>
                    <button className="p-2 hover:bg-gray-50 rounded-full text-gray-600">
                        <span className="material-symbols-outlined">settings</span>
                    </button>
                </div>
            </header>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                {/* My Profile */}
                <div className="flex items-center gap-4 mb-8 p-4 bg-gray-50 rounded-2xl">
                    <div className="relative">
                        <img 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB54j1Mf6dCWrlkNcHxn0jrhoDY50hIs-yvs-niUjgJUTPymC8SFhf7R-9I3hhzeGOnm1uskW9RPu6oVWOMjfhWRdew72c1Mg5jSMjiFX_Isu7YkRztKNsPn2-xIDJXedwA0EEvvYBdGvRj8ow_wN5pTvVMU-jTFcriAp0OxIY1Q1oS3DrcpgDGMOkVsyTbG6USkcloaXagWNwe6YLJ0SOMtNm5yzTkwwBnQk-tO4M7jHpJBIt1e1_S0Q0M8y8ULdJ5dAg7ILyRY8U" 
                            alt="My Profile" 
                            className="w-16 h-16 rounded-full object-cover"
                        />
                        <div className="absolute bottom-0 right-0 w-4 h-4 bg-[#06C755] border-2 border-white rounded-full"></div>
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-gray-900">Alex Rivera</h2>
                        <p className="text-sm text-gray-500">Keep moving forward 🚀</p>
                    </div>
                </div>

                {/* Add Friends Actions */}
                <div className="grid grid-cols-4 gap-4 mb-8">
                    <button className="flex flex-col items-center gap-2 p-3 hover:bg-gray-50 rounded-xl transition-all">
                        <div className="w-12 h-12 bg-[#06C755]/10 text-[#06C755] rounded-full flex items-center justify-center">
                            <span className="material-symbols-outlined">qr_code_scanner</span>
                        </div>
                        <span className="text-xs font-medium text-gray-600">QR Code</span>
                    </button>
                    <button className="flex flex-col items-center gap-2 p-3 hover:bg-gray-50 rounded-xl transition-all">
                        <div className="w-12 h-12 bg-[#06C755]/10 text-[#06C755] rounded-full flex items-center justify-center">
                            <span className="material-symbols-outlined">search</span>
                        </div>
                        <span className="text-xs font-medium text-gray-600">Search</span>
                    </button>
                    <button className="flex flex-col items-center gap-2 p-3 hover:bg-gray-50 rounded-xl transition-all">
                        <div className="w-12 h-12 bg-[#06C755]/10 text-[#06C755] rounded-full flex items-center justify-center">
                            <span className="material-symbols-outlined">person_pin_circle</span>
                        </div>
                        <span className="text-xs font-medium text-gray-600">Nearby</span>
                    </button>
                    <button className="flex flex-col items-center gap-2 p-3 hover:bg-gray-50 rounded-xl transition-all">
                        <div className="w-12 h-12 bg-[#06C755]/10 text-[#06C755] rounded-full flex items-center justify-center">
                            <span className="material-symbols-outlined">sync_alt</span>
                        </div>
                        <span className="text-xs font-medium text-gray-600">Sync</span>
                    </button>
                </div>

                {/* Friends List */}
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider">Friends (148)</h3>
                        <button className="text-sm text-[#06C755] font-medium">Filter</button>
                    </div>
                    
                    {Object.entries(friendSections).map(([letter, friends]) => (
                        <div key={letter}>
                            <h4 className="text-xs font-bold text-gray-400 mb-3 ml-2">{letter}</h4>
                            <div className="space-y-1">
                                {friends.map((friend, i) => (
                                    <div key={i} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-xl cursor-pointer group">
                                        <img src={friend.avatar} alt={friend.name} className="w-10 h-10 rounded-full object-cover" />
                                        <div className="flex-1 border-b border-gray-50 pb-2 group-last:border-0">
                                            <div className="font-semibold text-gray-900">{friend.name}</div>
                                            <div className="text-xs text-gray-500">{friend.status}</div>
                                        </div>
                                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 text-gray-400 hover:text-[#06C755] bg-gray-100 hover:bg-[#06C755]/10 rounded-full">
                                                <span className="material-symbols-outlined text-[18px]">chat_bubble</span>
                                            </button>
                                            <button className="p-2 text-gray-400 hover:text-[#06C755] bg-gray-100 hover:bg-[#06C755]/10 rounded-full">
                                                <span className="material-symbols-outlined text-[18px]">call</span>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
};

export default FriendsPage;
