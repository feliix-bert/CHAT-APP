import React from 'react';

// Compact ChatInput (WhatsApp style)
const ChatInput = () => {
  return (
    <footer className="bg-white border-t border-gray-200 px-3 py-2 shrink-0">
      <div className="flex items-center gap-2">
        {/* Left actions */}
        <div className="flex items-center gap-0.5 shrink-0">
          <button className="p-2 rounded-full hover:bg-gray-100 text-gray-500">
            <span className="material-symbols-outlined text-[22px]">add</span>
          </button>
          <button className="hidden lg:block p-2 rounded-full hover:bg-gray-100 text-gray-500">
            <span className="material-symbols-outlined text-[22px]">image</span>
          </button>
          <button className="hidden lg:block p-2 rounded-full hover:bg-gray-100 text-gray-500">
            <span className="material-symbols-outlined text-[22px]">attach_file</span>
          </button>
        </div>

        {/* Input */}
        <div className="flex-1 bg-gray-100 rounded-full flex items-center px-4 py-2">
          <input 
            className="w-full bg-transparent border-none focus:ring-0 text-[14px] placeholder-gray-400 text-gray-800" 
            placeholder="Type a message..." 
            type="text" 
          />
          <button className="text-gray-400 hover:text-primary ml-2">
            <span className="material-symbols-outlined text-[22px]">sentiment_satisfied</span>
          </button>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-1 shrink-0">
          <button className="p-2 rounded-full hover:bg-gray-100 text-gray-500">
            <span className="material-symbols-outlined text-[22px]">mic</span>
          </button>
          <button className="size-10 bg-primary rounded-full flex items-center justify-center text-white hover:bg-primary/90 transition-colors">
            <span className="material-symbols-outlined text-[20px]">send</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default ChatInput;
