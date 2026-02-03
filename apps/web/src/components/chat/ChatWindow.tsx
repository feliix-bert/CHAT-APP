import React from 'react';
import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import ChatInput from './ChatInput';

// ChatWindow fills remaining space, no scroll on container
const ChatWindow = () => {
  return (
    <main className="flex-1 flex flex-col bg-white overflow-hidden h-full">
      <ChatHeader />
      <MessageList />
      <ChatInput />
    </main>
  );
};

export default ChatWindow;
