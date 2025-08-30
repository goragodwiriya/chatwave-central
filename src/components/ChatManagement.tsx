import { useState } from 'react';
import { ChatList } from './ChatList';
import { ChatWindow } from './ChatWindow';
import { CustomerPanel } from './CustomerPanel';
import { Chat, ChatFilter } from '@/types/chat';
import { mockChats } from '@/data/mockChats';

export function ChatManagement() {
  const [chats, setChats] = useState<Chat[]>(mockChats);
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [filter, setFilter] = useState<ChatFilter>({});

  const handleSelectChat = (chat: Chat) => {
    setSelectedChat(chat);
    // Mark messages as read when chat is selected
    const updatedChats = chats.map(c => 
      c.id === chat.id 
        ? { 
            ...c, 
            messages: c.messages.map(m => ({ ...m, isRead: true })),
            status: c.status === 'unread' ? 'pending' : c.status
          }
        : c
    );
    setChats(updatedChats);
    setSelectedChat(updatedChats.find(c => c.id === chat.id) || null);
  };

  const handleSendMessage = (content: string) => {
    if (!selectedChat) return;

    const newMessage = {
      id: `${selectedChat.id}-${Date.now()}`,
      content,
      timestamp: new Date(),
      isFromCustomer: false,
      isRead: false,
    };

    const updatedChats = chats.map(chat =>
      chat.id === selectedChat.id
        ? {
            ...chat,
            messages: [...chat.messages, newMessage],
            lastActivity: new Date(),
          }
        : chat
    );

    setChats(updatedChats);
    setSelectedChat(updatedChats.find(c => c.id === selectedChat.id) || null);
  };

  const handleUpdateChatStatus = (chatId: string, status: Chat['status']) => {
    const updatedChats = chats.map(chat =>
      chat.id === chatId ? { ...chat, status } : chat
    );
    setChats(updatedChats);
    if (selectedChat?.id === chatId) {
      setSelectedChat(updatedChats.find(c => c.id === chatId) || null);
    }
  };

  const handleAssignChat = (chatId: string, assignee: string) => {
    const updatedChats = chats.map(chat =>
      chat.id === chatId ? { ...chat, assignedTo: assignee } : chat
    );
    setChats(updatedChats);
    if (selectedChat?.id === chatId) {
      setSelectedChat(updatedChats.find(c => c.id === chatId) || null);
    }
  };

  const handleAddTag = (chatId: string, tag: string) => {
    const updatedChats = chats.map(chat =>
      chat.id === chatId && !chat.tags.includes(tag)
        ? { ...chat, tags: [...chat.tags, tag] }
        : chat
    );
    setChats(updatedChats);
    if (selectedChat?.id === chatId) {
      setSelectedChat(updatedChats.find(c => c.id === chatId) || null);
    }
  };

  const handleRemoveTag = (chatId: string, tag: string) => {
    const updatedChats = chats.map(chat =>
      chat.id === chatId
        ? { ...chat, tags: chat.tags.filter(t => t !== tag) }
        : chat
    );
    setChats(updatedChats);
    if (selectedChat?.id === chatId) {
      setSelectedChat(updatedChats.find(c => c.id === chatId) || null);
    }
  };

  const handleAddNote = (chatId: string, noteContent: string) => {
    const newNote = {
      id: `note-${Date.now()}`,
      content: noteContent,
      author: 'ผู้ใช้ปัจจุบัน', // In real app, get from auth context
      timestamp: new Date(),
    };

    const updatedChats = chats.map(chat =>
      chat.id === chatId
        ? { ...chat, internalNotes: [...chat.internalNotes, newNote] }
        : chat
    );
    setChats(updatedChats);
    if (selectedChat?.id === chatId) {
      setSelectedChat(updatedChats.find(c => c.id === chatId) || null);
    }
  };

  return (
    <div className="flex h-screen bg-background">
      {/* Chat List Sidebar */}
      <div className="w-80 flex-shrink-0">
        <ChatList
          chats={chats}
          selectedChatId={selectedChat?.id}
          onSelectChat={handleSelectChat}
          filter={filter}
          onFilterChange={setFilter}
        />
      </div>

      {/* Chat Window */}
      <div className="flex-1">
        <ChatWindow
          chat={selectedChat}
          onSendMessage={handleSendMessage}
          onUpdateChatStatus={handleUpdateChatStatus}
        />
      </div>

      {/* Customer Info Panel */}
      {selectedChat && (
        <CustomerPanel
          chat={selectedChat}
          onAssignChat={handleAssignChat}
          onAddTag={handleAddTag}
          onRemoveTag={handleRemoveTag}
          onAddNote={handleAddNote}
        />
      )}
    </div>
  );
}