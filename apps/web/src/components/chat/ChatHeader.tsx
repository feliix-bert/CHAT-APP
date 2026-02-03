import React from 'react';

// Compact ChatHeader (WhatsApp style)
const ChatHeader = () => {
    return (
        <header className="h-14 flex items-center justify-between px-4 border-b border-gray-200 bg-white shrink-0">
            <div className="flex items-center gap-3 overflow-hidden">
                {/* Mobile Back Button */}
                <button className="lg:hidden text-gray-600 -ml-1">
                    <span className="material-symbols-outlined text-[22px]">arrow_back</span>
                </button>
                
                {/* Avatar - mobile only */}
                <div 
                    className="lg:hidden size-9 rounded-full bg-cover bg-center shrink-0"
                    style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD5aWKloEhp2w5cwelP9-GTdD8pgHN14f9SbLxJmFVcE_D-kIdSxp73HR3ap4-hMuKW4KR4OsgPoaNpFqOp0Rz-vQN5oXApcPipFfMN2Uh5QmbguxINMPNaaAJu4SGfae7X2jKiC0Cf9mPIxcupDhQ2eeC_63toA-wfhB10K3JXMinjwhEHFUGDXdI9eE8KUqTF6kOI011rmLk8mq2iIHmyLyQxT-v-8PNPj6OPDjMoUV3FC2q2v9jDRbVBbpTAGH6ZT6cDc4Dldxw")' }}
                ></div>
                
                <div className="min-w-0">
                    <h2 className="text-[15px] font-semibold text-gray-900 truncate">Team Sync #general</h2>
                    <div className="flex items-center gap-1">
                        <span className="size-1.5 bg-primary rounded-full"></span>
                        <p className="text-[12px] text-gray-500">12 Members</p>
                    </div>
                </div>
            </div>
            
            <div className="flex items-center gap-1">
                <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-500">
                    <span className="material-symbols-outlined text-[22px]">search</span>
                </button>
                <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-500">
                    <span className="material-symbols-outlined text-[22px]">call</span>
                </button>
                <button className="hidden lg:block p-2 rounded-lg hover:bg-gray-100 text-gray-500">
                    <span className="material-symbols-outlined text-[22px]">videocam</span>
                </button>
                <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-500">
                    <span className="material-symbols-outlined text-[22px]">more_vert</span>
                </button>
            </div>
        </header>
    );
};

export default ChatHeader;
