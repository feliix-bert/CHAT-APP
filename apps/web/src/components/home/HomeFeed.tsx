import React, { useState } from 'react';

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

export default HomeFeed;
