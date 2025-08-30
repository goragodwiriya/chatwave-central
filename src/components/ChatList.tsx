import { useState } from 'react';
import { Search, Filter, MoreVertical, MessageCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Chat, ChatFilter } from '@/types/chat';
import { formatDistanceToNow } from 'date-fns';
import { th } from 'date-fns/locale';

interface ChatListProps {
  chats: Chat[];
  selectedChatId?: string;
  onSelectChat: (chat: Chat) => void;
  filter: ChatFilter;
  onFilterChange: (filter: ChatFilter) => void;
}

const platformColors = {
  facebook: 'bg-blue-500',
  instagram: 'bg-pink-500',
  whatsapp: 'bg-green-500',
  line: 'bg-green-600',
};

const statusColors = {
  unread: 'status-unread',
  pending: 'status-pending',
  resolved: 'status-resolved',
};

const priorityColors = {
  low: 'border-l-green-500',
  medium: 'border-l-yellow-500',
  high: 'border-l-red-500',
};

export function ChatList({ chats, selectedChatId, onSelectChat, filter, onFilterChange }: ChatListProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredChats = chats.filter(chat => {
    const matchesSearch = !searchTerm || 
      chat.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      chat.messages.some(msg => msg.content.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = !filter.status || chat.status === filter.status;
    const matchesPlatform = !filter.platform || chat.customer.platform === filter.platform;
    const matchesPriority = !filter.priority || chat.priority === filter.priority;
    
    return matchesSearch && matchesStatus && matchesPlatform && matchesPriority;
  });

  const getUnreadCount = (chat: Chat) => {
    return chat.messages.filter(msg => !msg.isRead && msg.isFromCustomer).length;
  };

  const getLastMessage = (chat: Chat) => {
    const lastMessage = chat.messages[chat.messages.length - 1];
    return lastMessage ? lastMessage.content : 'ไม่มีข้อความ';
  };

  return (
    <div className="flex flex-col h-full bg-card border-r border-border">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-foreground">แชททั้งหมด</h2>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={() => onFilterChange({ ...filter, status: undefined })}>
                ทั้งหมด
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onFilterChange({ ...filter, status: 'unread' })}>
                ยังไม่อ่าน
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onFilterChange({ ...filter, status: 'pending' })}>
                กำลังดำเนินการ
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onFilterChange({ ...filter, status: 'resolved' })}>
                เสร็จสิ้น
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="ค้นหาแชท..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {filteredChats.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
            <MessageCircle className="h-12 w-12 mb-2" />
            <p>ไม่พบแชท</p>
          </div>
        ) : (
          filteredChats.map((chat) => {
            const unreadCount = getUnreadCount(chat);
            const isSelected = selectedChatId === chat.id;
            
            return (
              <div
                key={chat.id}
                onClick={() => onSelectChat(chat)}
                className={`p-4 border-b border-border cursor-pointer transition-smooth border-l-4 hover:bg-accent/50 ${
                  isSelected ? 'bg-accent border-l-primary' : priorityColors[chat.priority]
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className="relative">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={chat.customer.avatar} alt={chat.customer.name} />
                      <AvatarFallback>{chat.customer.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-card ${platformColors[chat.customer.platform]}`} />
                    {chat.customer.isOnline && (
                      <div className="absolute top-0 right-0 w-3 h-3 bg-success rounded-full border-2 border-card" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-foreground truncate">{chat.customer.name}</h3>
                      <div className="flex items-center space-x-2">
                        {unreadCount > 0 && (
                          <Badge variant="secondary" className="bg-unread text-unread-foreground text-xs">
                            {unreadCount}
                          </Badge>
                        )}
                        <Badge className={`text-xs ${statusColors[chat.status]}`}>
                          {chat.status === 'unread' ? 'ยังไม่อ่าน' : 
                           chat.status === 'pending' ? 'กำลังดำเนินการ' : 'เสร็จสิ้น'}
                        </Badge>
                      </div>
                    </div>
                    
                    <p className="text-sm text-muted-foreground truncate mt-1">
                      {getLastMessage(chat)}
                    </p>
                    
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-muted-foreground">
                        {formatDistanceToNow(chat.lastActivity, { addSuffix: true, locale: th })}
                      </span>
                      {chat.assignedTo && (
                        <span className="text-xs text-muted-foreground">
                          {chat.assignedTo}
                        </span>
                      )}
                    </div>

                    {chat.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {chat.tags.slice(0, 2).map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        {chat.tags.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{chat.tags.length - 2}
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}