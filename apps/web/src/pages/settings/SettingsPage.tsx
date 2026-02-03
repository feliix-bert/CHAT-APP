import { useState } from 'react';
import { useAuthStore } from '../../store/authStore';

const SettingsPage = () => {
    const [darkMode, setDarkMode] = useState(false);
    const logout = useAuthStore((state) => state.logout);

    const settingSections = [
        {
            title: 'Account',
            items: [
                { icon: 'person', label: 'Profile', value: 'Alex Rivera' },
                { icon: 'lock', label: 'Privacy' },
                { icon: 'security', label: 'Security' },
            ]
        },
        {
            title: 'General',
            items: [
                { icon: 'notifications', label: 'Notifications' },
                { icon: 'palette', label: 'Appearance', isToggle: true, toggleValue: darkMode, onToggle: () => setDarkMode(!darkMode) },
                { icon: 'language', label: 'Language', value: 'English' },
            ]
        },
        {
            title: 'Support',
            items: [
                { icon: 'help', label: 'Help Center' },
                { icon: 'info', label: 'About' },
            ]
        }
    ];

    return (
        <main className="flex-1 flex flex-col h-full bg-white overflow-hidden">
            <header className="px-6 py-4 border-b border-gray-100">
                <h1 className="text-xl font-bold text-gray-900">Settings</h1>
            </header>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                <div className="space-y-8">
                    {settingSections.map((section, i) => (
                        <section key={i}>
                            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 px-2">{section.title}</h2>
                            <div className="bg-gray-50 rounded-2xl overflow-hidden">
                                {section.items.map((item, j) => (
                                    <div 
                                        key={j} 
                                        className="flex items-center gap-4 p-4 hover:bg-gray-100 transition-colors cursor-pointer border-b border-gray-100 last:border-0"
                                        onClick={item.isToggle ? item.onToggle : undefined}
                                    >
                                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-gray-600">
                                            <span className="material-symbols-outlined">{item.icon}</span>
                                        </div>
                                        <div className="flex-1 font-medium text-gray-700">
                                            {item.label}
                                        </div>
                                        {item.value && (
                                            <div className="text-sm text-gray-400">{item.value}</div>
                                        )}
                                        {item.isToggle ? (
                                            <div className={`w-12 h-6 rounded-full transition-colors relative ${item.toggleValue ? 'bg-[#06C755]' : 'bg-gray-300'}`}>
                                                <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${item.toggleValue ? 'translate-x-6' : ''}`}></div>
                                            </div>
                                        ) : (
                                            <span className="material-symbols-outlined text-gray-400">chevron_right</span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    ))}
                    
                    <button 
                        onClick={logout}
                        className="w-full p-4 text-red-500 font-bold bg-red-50 hover:bg-red-100 rounded-2xl transition-colors"
                    >
                        Log Out
                    </button>
                </div>
            </div>
        </main>
    );
};

export default SettingsPage;
