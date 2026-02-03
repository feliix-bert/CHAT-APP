import React from 'react';

// ==================== MOBILE HEADER ====================
interface MobileHeaderProps {
    currentView: string;
}

const MobileHeader: React.FC<MobileHeaderProps> = ({ currentView }) => (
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

export default MobileHeader;
