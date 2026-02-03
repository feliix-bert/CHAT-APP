import React from 'react';

const CallsPage = () => {
    const recentCalls = [
        { id: 1, name: 'Alex Johnson', type: 'incoming', duration: '45 min', timestamp: '2 hours ago', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop' },
        { id: 2, name: 'Sarah Chen', type: 'outgoing', duration: '12 min', timestamp: '1 day ago', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
        { id: 3, name: 'Mike Davis', type: 'missed', duration: '—', timestamp: '2 days ago', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop' },
    ];

    return (
        <main className="flex-1 flex flex-col h-full bg-white overflow-hidden">
            {/* Header */}
            <header className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                <h1 className="text-xl font-bold text-gray-900">Calls</h1>
                <div className="flex gap-2">
                    <button className="p-2 hover:bg-gray-50 rounded-full text-gray-600">
                        <span className="material-symbols-outlined">phone_in_talk</span>
                    </button>
                    <button className="p-2 hover:bg-gray-50 rounded-full text-gray-600">
                        <span className="material-symbols-outlined">settings</span>
                    </button>
                </div>
            </header>

            {/* Call History */}
            <div className="flex-1 overflow-y-auto custom-scrollbar">
                <div className="divide-y divide-gray-100">
                    {recentCalls.map((call) => (
                        <div key={call.id} className="px-6 py-4 hover:bg-gray-50 cursor-pointer transition-colors flex items-center justify-between">
                            <div className="flex items-center gap-4 flex-1">
                                <img 
                                    src={call.avatar}
                                    alt={call.name}
                                    className="w-12 h-12 rounded-full object-cover"
                                />
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-medium text-gray-900">{call.name}</h3>
                                    <div className="flex items-center gap-2 text-sm text-gray-500">
                                        <span className="material-symbols-outlined text-xs">
                                            {call.type === 'incoming' ? 'call_received' : call.type === 'outgoing' ? 'call_made' : 'call_missed'}
                                        </span>
                                        <span>{call.duration}</span>
                                        <span>•</span>
                                        <span>{call.timestamp}</span>
                                    </div>
                                </div>
                            </div>
                            <button className="p-2 hover:bg-white rounded-full text-blue-500">
                                <span className="material-symbols-outlined">call</span>
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
};

export default CallsPage;