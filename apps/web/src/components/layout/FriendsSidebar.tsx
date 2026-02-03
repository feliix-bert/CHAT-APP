import React from 'react';

// ==================== FRIEND ITEM ====================
// Integrated here as it's primarily used in this sidebar
const FriendItem = ({ name, subtitle, image, showAddButton, isOnline, index }: {
    name: string;
    subtitle?: string;
    image: string;
    showAddButton?: boolean;
    isOnline?: boolean;
    index: number;
}) => (
    <div 
        className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-xl transition-all cursor-pointer group animate-slide-in-right"
        style={{ animationDelay: `${index * 80}ms` }}
    >
        <div className="relative">
            <div 
                className="w-10 h-10 rounded-full bg-cover bg-center ring-2 ring-gray-100 group-hover:ring-[#06C755]/30 transition-all group-hover:scale-105"
                style={{ backgroundImage: `url("${image}")` }}
            />
            {isOnline && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#06C755] rounded-full border-2 border-white animate-pulse-soft"></div>
            )}
        </div>
        <div className="flex-1 min-w-0">
            <div className="font-semibold text-gray-900 text-sm truncate group-hover:text-[#06C755] transition-colors">{name}</div>
            {subtitle && <div className="text-xs text-gray-500 truncate">{subtitle}</div>}
        </div>
        {showAddButton && (
            <button className="p-1.5 bg-[#06C755]/10 hover:bg-[#06C755] text-[#06C755] hover:text-white rounded-lg transition-all group/btn">
                <span className="material-symbols-outlined text-[18px] group-hover/btn:rotate-90 transition-transform">person_add</span>
            </button>
        )}
    </div>
);

const FriendsSidebar = () => {
    const suggestedFriends = [
        { name: 'Sarah Jenkins', subtitle: 'Product Manager', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop' },
        { name: 'David Kim', subtitle: 'Followed by Marcus', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop' },
        { name: 'Emily Chen', subtitle: 'Designer at Studio', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop' },
    ];

    const onlineFriends = [
        { name: 'Mike Ross', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop' },
        { name: 'Jenny Wilson', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop' },
    ];

    return (
        <aside className="hidden xl:flex flex-col w-[300px] bg-white border-l border-gray-100 h-full p-5 shrink-0">
            {/* Search */}
            <div className="relative mb-6 animate-fade-in">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[20px]">search</span>
                <input 
                    type="text"
                    placeholder="Search friends..."
                    className="w-full bg-gray-50 hover:bg-gray-100 focus:bg-white border border-gray-200 focus:border-[#06C755] rounded-xl pl-10 pr-4 py-2.5 text-sm placeholder-gray-400 outline-none transition-all duration-300 focus:ring-2 focus:ring-[#06C755]/20"
                />
            </div>

            {/* Suggested Friends */}
            <section className="mb-6">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-gray-900">Suggested Friends</h3>
                    <button className="text-sm font-medium text-red-500 hover:text-red-600 transition-colors">See All</button>
                </div>
                <div className="space-y-1">
                    {suggestedFriends.map((friend, i) => (
                        <FriendItem key={i} {...friend} showAddButton index={i} />
                    ))}
                </div>
            </section>

            {/* Online Friends */}
            <section className="flex-1">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-gray-900">Online Friends</h3>
                    <span className="text-sm font-medium text-[#06C755]">{onlineFriends.length} Active</span>
                </div>
                <div className="space-y-1">
                    {onlineFriends.map((friend, i) => (
                        <FriendItem key={i} {...friend} isOnline index={i} />
                    ))}
                </div>
            </section>

            {/* Footer */}
            <footer className="pt-4 mt-4 border-t border-gray-100">
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-400">
                    <a href="#" className="hover:text-gray-600 transition-colors">About</a>
                    <a href="#" className="hover:text-gray-600 transition-colors">Help</a>
                    <a href="#" className="hover:text-gray-600 transition-colors">Privacy</a>
                    <a href="#" className="hover:text-gray-600 transition-colors">Terms</a>
                </div>
                <p className="text-xs text-gray-400 mt-2">© 2023 Ngobrol.in</p>
            </footer>
        </aside>
    );
};

export default FriendsSidebar;
