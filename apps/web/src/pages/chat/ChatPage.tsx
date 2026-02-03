import React from 'react';
import ChatList from '../../components/chat/ChatList';
import ChatWindow from '../../components/chat/ChatWindow';

const ChatPage = () => {
    return (
        <div className="flex-1 flex h-full overflow-hidden">
            <ChatList />
            <ChatWindow />
        </div>
    );
};

export default ChatPage;
