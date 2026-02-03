import React from 'react';

const chats = [
  {
    id: 1,
    name: "Team Sync #general",
    time: "10:42",
    message: "Jordan: The latest mockups...",
    unread: 1,
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuD5aWKloEhp2w5cwelP9-GTdD8pgHN14f9SbLxJmFVcE_D-kIdSxp73HR3ap4-hMuKW4KR4OsgPoaNpFqOp0Rz-vQN5oXApcPipFfMN2Uh5QmbguxINMPNaaAJu4SGfae7X2jKiC0Cf9mPIxcupDhQ2eeC_63toA-wfhB10K3JXMinjwhEHFUGDXdI9eE8KUqTF6kOI011rmLk8mq2iIHmyLyQxT-v-8PNPj6OPDjMoUV3FC2q2v9jDRbVBbpTAGH6ZT6cDc4Dldxw",
    isActive: true,
    isOnline: true
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    time: "Yesterday",
    message: "Can we jump on a quick call?",
    unread: 0,
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDDX2gfUPXm0R4DVbpC-V6IThCTwWQlmuJlqVtk0RL41m6_TlgmvzbgAJ7BMUfcHGPA8TDpKK3nKhBOgLT9-eCUlKZAsz56ZfGL_ywZD16PP8W7zAVTilCXjXMod8GIGI7W63B1OCvwuVYQdU3alk1dkZsQOOlZx-Od9ec1PRZkhdtA5YtNwEBdBDmgv0z6SdhsgyVTIsv6q4rCpNAdMKXylU1yR8fGLsYWG695FgfEG7P_kgzG9wRp0jNKxsRbuiuHTGIAQMNN_xk",
    isActive: false,
    isOnline: false
  },
  {
    id: 3,
    name: "Marcus Chen",
    time: "Mon",
    message: "The API docs have been updated.",
    unread: 3,
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDLfSrK8sD5y6dIwCDgtmab7Sm1N573WID-el-xDUhcghB1oNSClQCm8yKK9slmRkNez-bPWS5esiqBEMH-EzhVgDCanU93Gq1nmv-vHWN6CkQQgj16f8ZFp1UhRx5o4G2kNV9Vm9QzvaJOMHKvQVuiVQZdXku4vxFc_zle7kOFbOGqxiprOC6r5ues_sKIYpov59WV7WpE59dq8BbmD1_sjM5iTTZrDshsUcLdzo_IcYQs-NeEPJoRBPbcR_D9MJ0zEorzXg-PO9I",
    isActive: false,
    isOnline: true
  },
  {
    id: 4,
    name: "Design Team",
    time: "Sun",
    message: "Sent a photo.",
    unread: 0,
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCluG331wnmjKH5ZkTnNGw5ExdnP9wau3kATKViatwoNWS5ogJ-B3bM17mLCv45mHV1NQus6XZQlOVcCNb-UA_yxAqwvhSieACHyM5JtJCEyZdUCpK84UvOzNh8ETDbl4bhZNrCfNPSrQQLro3WXdYyrMk_t9fCol-BkzSSozpnNJOnRiUpK3JlPflQE6PKErjr7hRMS5EI8pJ1FR7pIWiu_8ZmPnlWaVZ6fQFZ_8mu0ZlnlEGDXYsu-OQKjjRqNX22xhyj5ybQ82k",
    isActive: false,
    isOnline: false
  },
  {
    id: 5,
    name: "Alex Johnson",
    time: "Sat",
    message: "Thanks for the update!",
    unread: 0,
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuB1XsSvTuUmMuCJygvdhyzuQbeKkpf_n__t4y8WKkziJhktAWmi5i9YjyJdttKhw1lUGsZiLTJzCahq_IlLyK4Gn-Qg7kzfc8_m7JzoG_x4N49biZs4_zNBPOM6vz4UZXuWGJgJEwtrZqkHOmFhhxh_5DECMVFmME1hHK48S0AYswD7IxNBjuoJLUk0wPT-ETueHDSg2MM9rA00jENccoHi4Go21GJnEMS1f1PZAuScaUvkViH3YSHAc1iU6VxFZgM9KpvMI-0HQV8",
    isActive: false,
    isOnline: false
  },
  {
    id: 6,
    name: "Project Alpha",
    time: "Fri",
    message: "Meeting notes attached",
    unread: 2,
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAR05RXojubHkXK55NHIvWUSnjuk-8cuIuDB9Iu6tmGtDb979JbLBHj-rxYWfBQrYSWQy7WssIQ8giQM9NBxW41_06j8R4IoVKhEbYcKsH4hP95Fa8SAkHHsMI8kASq_GDTJtxx_nGjedBfhAIuV6yy6QNbwJft8xB7HD6VLYe2_CqGIWZHs-6t8rUaebLicL7nGhqdgtH-A9Z1wnPh-ygLRikKENwWqrA8Ws3RzlYbmQ64yNpHrEGJU3y_JwIGLUi3QOpmUNt-zX4",
    isActive: false,
    isOnline: true
  }
];

// ChatList with VISIBLE scrollbar
const ChatList = () => {
  return (
    <aside className="hidden lg:flex w-[320px] flex-col border-r border-gray-200 bg-white h-full overflow-hidden">
      {/* Header - fixed */}
      <div className="px-4 py-3 shrink-0 border-b border-gray-100">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-lg font-bold text-gray-900">Chats</h1>
          <div className="flex gap-1">
            <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><span className="material-symbols-outlined text-[20px]">playlist_add_check</span></button>
            <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><span className="material-symbols-outlined text-[20px]">more_horiz</span></button>
          </div>
        </div>
        <div className="relative">
          <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 text-[18px]">search</span>
          <input 
            className="w-full bg-gray-100 border-none rounded-lg py-2 pl-9 pr-3 text-sm focus:ring-1 focus:ring-primary placeholder-gray-400" 
            placeholder="Search" 
            type="text" 
          />
        </div>
      </div>
      
      {/* Chat list - SCROLLABLE with VISIBLE scrollbar */}
      <div className="flex-1 custom-scrollbar-thin">
        {chats.map((chat) => (
          <div 
            key={chat.id}
            className={`flex items-center gap-3 px-4 py-2.5 cursor-pointer transition-colors ${chat.isActive ? 'bg-primary/5' : 'hover:bg-gray-50'}`}
          >
            <div className="relative shrink-0">
              <div 
                className="bg-center bg-no-repeat bg-cover rounded-full size-10" 
                style={{ backgroundImage: `url("${chat.avatar}")` }}
              ></div>
              {chat.isOnline && (
                <div className="absolute bottom-0 right-0 size-2.5 bg-primary border-2 border-white rounded-full"></div>
              )}
            </div>
            <div className="flex-1 overflow-hidden min-w-0">
              <div className="flex justify-between items-baseline gap-2">
                <span className="text-sm font-semibold text-gray-900 truncate">{chat.name}</span>
                <span className="text-[11px] text-gray-500 shrink-0">{chat.time}</span>
              </div>
              <div className="flex justify-between items-center gap-2 mt-0.5">
                <p className="text-[13px] text-gray-500 truncate">{chat.message}</p>
                {chat.unread > 0 && (
                  <span className="bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center shrink-0">{chat.unread}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default ChatList;
