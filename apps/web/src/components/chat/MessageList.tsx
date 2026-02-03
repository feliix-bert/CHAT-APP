import React from 'react';

// MessageList with VISIBLE scrollbar
const MessageList = () => {
  return (
    <div className="flex-1 custom-scrollbar p-4 flex flex-col gap-3 bg-[#f0f2f5]">
      {/* Date separator */}
      <div className="flex justify-center my-1">
        <span className="text-[11px] font-medium text-gray-500 bg-white px-3 py-1 rounded-lg shadow-sm">Today</span>
      </div>

      {/* Incoming Message */}
      <div className="flex items-end gap-2 max-w-[75%]">
        <div 
          className="bg-cover bg-center rounded-full size-7 shrink-0 hidden lg:block" 
          style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB1XsSvTuUmMuCJygvdhyzuQbeKkpf_n__t4y8WKkziJhktAWmi5i9YjyJdttKhw1lUGsZiLTJzCahq_IlLyK4Gn-Qg7kzfc8_m7JzoG_x4N49biZs4_zNBPOM6vz4UZXuWGJgJEwtrZqkHOmFhhxh_5DECMVFmME1hHK48S0AYswD7IxNBjuoJLUk0wPT-ETueHDSg2MM9rA00jENccoHi4Go21GJnEMS1f1PZAuScaUvkViH3YSHAc1iU6VxFZgM9KpvMI-0HQV8")' }}
        ></div>
        <div className="flex flex-col gap-0.5">
          <span className="text-[11px] font-semibold text-gray-600 ml-1 hidden lg:block">Jordan Smith</span>
          <div className="relative bg-white text-gray-800 text-[14px] leading-relaxed px-3 py-2 rounded-lg rounded-tl-none shadow-sm">
            <div className="chat-bubble-tail-in"></div>
            The latest mockups are ready for review! What do you think?
          </div>
          <span className="text-[10px] text-gray-400 ml-1">10:30</span>
        </div>
      </div>

      {/* Outgoing Message */}
      <div className="flex items-end gap-2 self-end max-w-[75%]">
        <div className="flex flex-col gap-0.5 items-end">
          <div className="relative bg-primary text-white text-[14px] leading-relaxed px-3 py-2 rounded-lg rounded-tr-none shadow-sm">
            <div className="chat-bubble-tail-out"></div>
            They look incredible. Let's proceed!
          </div>
          <div className="flex items-center gap-1">
            <span className="text-[10px] text-primary font-medium">Read</span>
            <span className="text-[10px] text-gray-400">10:32</span>
          </div>
        </div>
      </div>

      {/* Outgoing with attachment */}
      <div className="flex items-end gap-2 self-end max-w-[75%]">
        <div className="flex flex-col gap-0.5 items-end">
          <div className="bg-white border border-gray-200 rounded-lg p-2 flex items-center gap-2 cursor-pointer hover:border-primary transition-colors shadow-sm">
            <div className="size-9 bg-red-50 text-red-500 rounded flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[18px]">picture_as_pdf</span>
            </div>
            <div className="min-w-0 text-left">
              <p className="text-[12px] font-semibold text-gray-800 truncate">Design Specs v2.0</p>
              <p className="text-[10px] text-gray-400">4.2 MB</p>
            </div>
          </div>
        </div>
      </div>

      {/* Incoming Message */}
      <div className="flex items-end gap-2 max-w-[75%]">
        <div 
          className="bg-cover bg-center rounded-full size-7 shrink-0 hidden lg:block" 
          style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAR05RXojubHkXK55NHIvWUSnjuk-8cuIuDB9Iu6tmGtDb979JbLBHj-rxYWfBQrYSWQy7WssIQ8giQM9NBxW41_06j8R4IoVKhEbYcKsH4hP95Fa8SAkHHsMI8kASq_GDTJtxx_nGjedBfhAIuV6yy6QNbwJft8xB7HD6VLYe2_CqGIWZHs-6t8rUaebLicL7nGhqdgtH-A9Z1wnPh-ygLRikKENwWqrA8Ws3RzlYbmQ64yNpHrEGJU3y_JwIGLUi3QOpmUNt-zX4")' }}
        ></div>
        <div className="flex flex-col gap-0.5">
          <span className="text-[11px] font-semibold text-gray-600 ml-1 hidden lg:block">Jordan Smith</span>
          <div className="relative bg-white text-gray-800 text-[14px] leading-relaxed px-3 py-2 rounded-lg rounded-tl-none shadow-sm">
            <div className="chat-bubble-tail-in"></div>
            Awesome! I'll share the Figma link with the team. 🚀
          </div>
          <span className="text-[10px] text-gray-400 ml-1">10:42</span>
        </div>
      </div>

      {/* More messages for scroll testing */}
      <div className="flex items-end gap-2 self-end max-w-[75%]">
        <div className="flex flex-col gap-0.5 items-end">
          <div className="relative bg-primary text-white text-[14px] leading-relaxed px-3 py-2 rounded-lg rounded-tr-none shadow-sm">
            <div className="chat-bubble-tail-out"></div>
            Perfect! Can you also send me the updated color palette?
          </div>
          <span className="text-[10px] text-gray-400">10:45</span>
        </div>
      </div>

      <div className="flex items-end gap-2 max-w-[75%]">
        <div 
          className="bg-cover bg-center rounded-full size-7 shrink-0 hidden lg:block" 
          style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB1XsSvTuUmMuCJygvdhyzuQbeKkpf_n__t4y8WKkziJhktAWmi5i9YjyJdttKhw1lUGsZiLTJzCahq_IlLyK4Gn-Qg7kzfc8_m7JzoG_x4N49biZs4_zNBPOM6vz4UZXuWGJgJEwtrZqkHOmFhhxh_5DECMVFmME1hHK48S0AYswD7IxNBjuoJLUk0wPT-ETueHDSg2MM9rA00jENccoHi4Go21GJnEMS1f1PZAuScaUvkViH3YSHAc1iU6VxFZgM9KpvMI-0HQV8")' }}
        ></div>
        <div className="flex flex-col gap-0.5">
          <span className="text-[11px] font-semibold text-gray-600 ml-1 hidden lg:block">Jordan Smith</span>
          <div className="relative bg-white text-gray-800 text-[14px] leading-relaxed px-3 py-2 rounded-lg rounded-tl-none shadow-sm">
            <div className="chat-bubble-tail-in"></div>
            Sure thing! I'll export it from Figma and share the link here.
          </div>
          <span className="text-[10px] text-gray-400 ml-1">10:48</span>
        </div>
      </div>

      <div className="flex items-end gap-2 self-end max-w-[75%]">
        <div className="flex flex-col gap-0.5 items-end">
          <div className="relative bg-primary text-white text-[14px] leading-relaxed px-3 py-2 rounded-lg rounded-tr-none shadow-sm">
            <div className="chat-bubble-tail-out"></div>
            Thanks! Also, let's schedule a call for tomorrow to discuss the implementation details.
          </div>
          <span className="text-[10px] text-gray-400">10:50</span>
        </div>
      </div>
    </div>
  );
};

export default MessageList;
