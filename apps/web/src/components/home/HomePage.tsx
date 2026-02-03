import { useState, useEffect } from 'react';
import ChatList from '../chat/ChatList';
import ChatWindow from '../chat/ChatWindow';

// ==================== PROFILE SIDEBAR ====================
const ProfileSidebar = ({ activeNav, onNavChange }: { activeNav: string; onNavChange: (id: string) => void }) => {
    const navItems = [
        { id: 'timeline', icon: 'home', label: 'Timeline', filled: true },
        { id: 'explore', icon: 'explore', label: 'Explore' },
        { id: 'chat', icon: 'chat_bubble', label: 'Chat', badge: 3 },
        { id: 'saved', icon: 'bookmark', label: 'Saved' },
        { id: 'settings', icon: 'settings', label: 'Settings' },
    ];

    return (
        <aside className="hidden lg:flex flex-col w-[280px] bg-white border-r border-gray-100 h-full">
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

            {/* Create Post Button */}
            <div className="p-4 border-t border-gray-50">
                <button className="w-full flex items-center justify-center gap-2 bg-[#06C755] hover:bg-[#05b34c] text-white font-bold py-3.5 px-6 rounded-xl transition-all duration-300 shadow-lg shadow-green-500/25 hover:shadow-green-500/40 hover:scale-[1.02] active:scale-[0.98] group">
                    <span className="material-symbols-outlined text-[20px] group-hover:rotate-90 transition-transform duration-300">add</span>
                    <span>Create Post</span>
                </button>
            </div>
        </aside>
    );
};

// ==================== STORY ITEM ====================
const StoryItem = ({ name, image, isOwn, isViewed, index }: { 
    name: string; 
    image: string; 
    isOwn?: boolean; 
    isViewed?: boolean;
    index: number;
}) => (
    <div 
        className="flex flex-col items-center gap-2 cursor-pointer group animate-fade-in"
        style={{ animationDelay: `${index * 100}ms` }}
    >
        <div className={`relative p-0.5 rounded-full transition-all duration-300 group-hover:scale-110
            ${isViewed ? 'bg-gray-300' : 'bg-gradient-to-tr from-[#06C755] via-[#4ade80] to-[#06C755]'}
            ${isOwn ? 'bg-none' : ''}
        `}>
            <div 
                className="w-14 h-14 rounded-full bg-cover bg-center border-2 border-white"
                style={{ backgroundImage: `url("${image}")` }}
            />
            {isOwn && (
                <div className="absolute bottom-0 right-0 w-5 h-5 bg-[#06C755] rounded-full border-2 border-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-white text-xs">add</span>
                </div>
            )}
        </div>
        <span className={`text-xs font-medium truncate max-w-[64px] ${isViewed ? 'text-gray-400' : 'text-gray-700'}`}>
            {isOwn ? 'My Story' : name}
        </span>
    </div>
);

// ==================== POST CARD ====================
const PostCard = ({ 
    author, 
    avatar, 
    time, 
    location, 
    content, 
    hashtags, 
    image,
    isVerified,
    index 
}: {
    author: string;
    avatar: string;
    time: string;
    location: string;
    content: string;
    hashtags: string[];
    image?: string;
    isVerified?: boolean;
    index: number;
}) => {
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(42);

    const handleLike = () => {
        setLiked(!liked);
        setLikeCount(prev => liked ? prev - 1 : prev + 1);
    };

    return (
        <article 
            className="bg-white rounded-2xl border border-gray-100 p-5 animate-slide-up hover:shadow-lg transition-shadow duration-300"
            style={{ animationDelay: `${index * 150}ms` }}
        >
            {/* Post Header */}
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div 
                        className="w-11 h-11 rounded-full bg-cover bg-center ring-2 ring-gray-100 hover:ring-[#06C755]/30 transition-all cursor-pointer hover:scale-105"
                        style={{ backgroundImage: `url("${avatar}")` }}
                    />
                    <div>
                        <div className="flex items-center gap-1.5">
                            <span className="font-bold text-gray-900 hover:text-[#06C755] transition-colors cursor-pointer">
                                {author}
                            </span>
                            {isVerified && (
                                <span className="material-symbols-outlined text-[#06C755] text-[16px] material-symbols-filled">verified</span>
                            )}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-gray-500">
                            <span>{time}</span>
                            <span>•</span>
                            <span>{location}</span>
                        </div>
                    </div>
                </div>
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors group">
                    <span className="material-symbols-outlined text-gray-400 group-hover:text-gray-600 text-[20px]">more_horiz</span>
                </button>
            </div>

            {/* Post Content */}
            <div className="mb-4">
                <p className="text-gray-800 leading-relaxed">
                    {content}
                </p>
                {hashtags.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                        {hashtags.map((tag, i) => (
                            <span 
                                key={i} 
                                className="text-[#06C755] hover:text-[#05b34c] cursor-pointer font-medium transition-colors"
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>
                )}
            </div>

            {/* Post Image */}
            {image && (
                <div className="mb-4 -mx-5">
                    <img 
                        src={image} 
                        alt="Post content"
                        className="w-full h-auto object-cover hover:brightness-95 transition-all cursor-pointer"
                    />
                </div>
            )}

            {/* Post Actions */}
            <div className="flex items-center gap-1 pt-3 border-t border-gray-100">
                <button 
                    onClick={handleLike}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-full transition-all duration-300 group
                        ${liked ? 'text-red-500 bg-red-50' : 'text-gray-500 hover:bg-gray-100'}`}
                >
                    <span className={`material-symbols-outlined text-[20px] transition-transform
                        ${liked ? 'material-symbols-filled animate-like-pop scale-110' : 'group-hover:scale-110'}`}>
                        favorite
                    </span>
                    <span className="text-sm font-medium">{likeCount}</span>
                </button>
                <button className="flex items-center gap-1.5 px-4 py-2 rounded-full text-gray-500 hover:bg-gray-100 transition-all group">
                    <span className="material-symbols-outlined text-[20px] group-hover:scale-110 transition-transform">chat_bubble_outline</span>
                    <span className="text-sm font-medium">12</span>
                </button>
                <button className="flex items-center gap-1.5 px-4 py-2 rounded-full text-gray-500 hover:bg-gray-100 transition-all group">
                    <span className="material-symbols-outlined text-[20px] group-hover:scale-110 transition-transform">share</span>
                </button>
                <button className="ml-auto p-2 rounded-full text-gray-500 hover:bg-gray-100 transition-all group">
                    <span className="material-symbols-outlined text-[20px] group-hover:scale-110 transition-transform">bookmark_border</span>
                </button>
            </div>
        </article>
    );
};

// ==================== HOME FEED ====================
const HomeFeed = () => {
    const stories = [
        { name: 'My Story', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB54j1Mf6dCWrlkNcHxn0jrhoDY50hIs-yvs-niUjgJUTPymC8SFhf7R-9I3hhzeGOnm1uskW9RPu6oVWOMjfhWRdew72c1Mg5jSMjiFX_Isu7YkRztKNsPn2-xIDJXedwA0EEvvYBdGvRj8ow_wN5pTvVMU-jTFcriAp0OxIY1Q1oS3DrcpgDGMOkVsyTbG6USkcloaXagWNwe6YLJ0SOMtNm5yzTkwwBnQk-tO4M7jHpJBIt1e1_S0Q0M8y8ULdJ5dAg7ILyRY8U', isOwn: true },
        { name: 'Sarah', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop' },
        { name: 'Marcus', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop' },
        { name: 'Jordan', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop' },
        { name: 'Viewed', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop', isViewed: true },
    ];

    const posts = [
        {
            author: 'Jordan Smith',
            avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
            time: '2 hours ago',
            location: 'Jakarta, ID',
            content: 'Just visited the new co-working space downtown! The vibe is absolutely electric. Great coffee and even better networking opportunities. Highly recommend checking it out if you\'re in the area! ☕ 💻',
            hashtags: ['RemoteWork', 'DigitalNomad'],
            image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=500&fit=crop',
            isVerified: true
        },
        {
            author: 'Emily Chen',
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
            time: '5 hours ago',
            location: 'Bali, ID',
            content: 'Sunset vibes from my favorite beach spot 🌅 Sometimes you just need to disconnect to reconnect with yourself.',
            hashtags: ['SunsetVibes', 'BeachLife', 'Mindfulness'],
            isVerified: false
        },
    ];

    return (
        <main className="flex-1 flex flex-col h-full overflow-hidden bg-[#f8f9fa]">
            {/* Header */}
            <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-100 shrink-0">
                <h1 className="text-xl font-bold text-gray-900">Home Feed</h1>
                <div className="flex items-center gap-2">
                    <button className="p-2.5 hover:bg-gray-100 rounded-xl transition-all group">
                        <span className="material-symbols-outlined text-gray-600 group-hover:text-[#06C755] text-[22px] group-hover:scale-110 transition-all">search</span>
                    </button>
                    <button className="relative p-2.5 hover:bg-gray-100 rounded-xl transition-all group">
                        <span className="material-symbols-outlined text-gray-600 group-hover:text-[#06C755] text-[22px] group-hover:scale-110 transition-all">mail</span>
                        <div className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white animate-pulse"></div>
                    </button>
                </div>
            </header>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-6 space-y-6">
                {/* Stories */}
                <section className="bg-white rounded-2xl p-5 border border-gray-100 animate-fade-in">
                    <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">Stories</h2>
                    <div className="flex gap-4 overflow-x-auto pb-2 custom-scrollbar-thin">
                        {stories.map((story, i) => (
                            <StoryItem 
                                key={i} 
                                {...story} 
                                index={i}
                            />
                        ))}
                    </div>
                </section>

                {/* Post Input */}
                <section className="bg-white rounded-2xl p-5 border border-gray-100 animate-slide-up" style={{ animationDelay: '100ms' }}>
                    <div className="flex items-center gap-4">
                        <div 
                            className="w-11 h-11 rounded-full bg-cover bg-center ring-2 ring-gray-100 shrink-0"
                            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB54j1Mf6dCWrlkNcHxn0jrhoDY50hIs-yvs-niUjgJUTPymC8SFhf7R-9I3hhzeGOnm1uskW9RPu6oVWOMjfhWRdew72c1Mg5jSMjiFX_Isu7YkRztKNsPn2-xIDJXedwA0EEvvYBdGvRj8ow_wN5pTvVMU-jTFcriAp0OxIY1Q1oS3DrcpgDGMOkVsyTbG6USkcloaXagWNwe6YLJ0SOMtNm5yzTkwwBnQk-tO4M7jHpJBIt1e1_S0Q0M8y8ULdJ5dAg7ILyRY8U")' }}
                        />
                        <input 
                            type="text"
                            placeholder="What's on your mind, Alex?"
                            className="flex-1 bg-gray-50 hover:bg-gray-100 focus:bg-white border border-gray-200 focus:border-[#06C755] rounded-xl px-4 py-3 text-sm placeholder-gray-400 outline-none transition-all duration-300 focus:ring-2 focus:ring-[#06C755]/20"
                        />
                        <div className="flex items-center gap-1">
                            <button className="p-2.5 hover:bg-gray-100 rounded-xl transition-all group">
                                <span className="material-symbols-outlined text-[#06C755] text-[22px] group-hover:scale-110 transition-transform">image</span>
                            </button>
                            <button className="p-2.5 hover:bg-gray-100 rounded-xl transition-all group">
                                <span className="material-symbols-outlined text-[#06C755] text-[22px] group-hover:scale-110 transition-transform">add_circle</span>
                            </button>
                        </div>
                    </div>
                </section>

                {/* Posts */}
                <div className="space-y-4">
                    {posts.map((post, i) => (
                        <PostCard key={i} {...post} index={i} />
                    ))}
                </div>
            </div>
        </main>
    );
};

// ==================== CHAT VIEW ====================
const ChatView = () => {
    return (
        <div className="flex-1 flex h-full overflow-hidden">
            <ChatList />
            <ChatWindow />
        </div>
    );
};

// ==================== FRIEND ITEM ====================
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

// ==================== FRIENDS SIDEBAR ====================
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
        <aside className="hidden xl:flex flex-col w-[300px] bg-white border-l border-gray-100 h-full p-5">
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

// ==================== MOBILE BOTTOM NAV ====================
const MobileNav = ({ activeTab, onTabChange }: { activeTab: string; onTabChange: (id: string) => void }) => {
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

// ==================== MOBILE HEADER ====================
const MobileHeader = ({ currentView }: { currentView: string }) => (
    <header className="lg:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-gray-100 shrink-0">
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#06C755] text-white rounded-lg flex items-center justify-center">
                <span className="font-bold">N</span>
            </div>
            <span className="font-bold text-gray-900">
                {currentView === 'chat' ? 'Chats' : 'Ngobrol'}<span className="text-[#06C755]">{currentView !== 'chat' && '.in'}</span>
            </span>
        </div>
        <div className="flex items-center gap-1">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-all">
                <span className="material-symbols-outlined text-gray-600 text-[22px]">search</span>
            </button>
            <button className="relative p-2 hover:bg-gray-100 rounded-full transition-all">
                <span className="material-symbols-outlined text-gray-600 text-[22px]">mail</span>
                <div className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></div>
            </button>
        </div>
    </header>
);

// ==================== MAIN HOMEPAGE ====================
const HomePage = () => {
    const [isLoaded, setIsLoaded] = useState(false);
    const [activeNav, setActiveNav] = useState('timeline');

    useEffect(() => {
        setIsLoaded(true);
    }, []);

    const handleNavChange = (id: string) => {
        setActiveNav(id);
    };

    // Render main content based on active navigation
    const renderMainContent = () => {
        switch (activeNav) {
            case 'chat':
                return <ChatView />;
            case 'timeline':
            default:
                return (
                    <>
                        <HomeFeed />
                        <FriendsSidebar />
                    </>
                );
        }
    };

    return (
        <div className={`h-screen w-screen overflow-hidden bg-[#f0f2f5] flex flex-col transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
            {/* Mobile Header */}
            <MobileHeader currentView={activeNav} />
            
            {/* Main Layout */}
            <div className="flex-1 flex overflow-hidden">
                {/* Left Sidebar - Desktop */}
                <ProfileSidebar activeNav={activeNav} onNavChange={handleNavChange} />
                
                {/* Main Content */}
                {renderMainContent()}
            </div>

            {/* Mobile Bottom Nav */}
            <MobileNav activeTab={activeNav} onTabChange={handleNavChange} />
        </div>
    );
};

export default HomePage;
