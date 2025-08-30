import { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Smile, MoreVertical, Phone, Video, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Chat, Message } from '@/types/chat';
import { formatDistanceToNow, format } from 'date-fns';
import { th } from 'date-fns/locale';
import { quickTemplates } from '@/data/mockChats';

interface ChatWindowProps {
  chat: Chat | null;
  onSendMessage?: (content: string) => void;
  onUpdateChatStatus?: (chatId: string, status: Chat['status']) => void;
}

const platformNames = {
  facebook: 'Facebook Messenger',
  instagram: 'Instagram DM',
  whatsapp: 'WhatsApp',
  line: 'LINE',
};

export function ChatWindow({ chat, onSendMessage, onUpdateChatStatus }: ChatWindowProps) {
  const [messageInput, setMessageInput] = useState('');
  const [showTemplates, setShowTemplates] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat?.messages]);

  const handleSendMessage = () => {
    if (!messageInput.trim() || !chat) return;
    
    onSendMessage?.(messageInput);
    setMessageInput('');
    inputRef.current?.focus();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleTemplateSelect = (template: typeof quickTemplates[0]) => {
    setMessageInput(template.content);
    setShowTemplates(false);
    inputRef.current?.focus();
  };

  if (!chat) {
    return (
      <div className="flex items-center justify-center h-full bg-card">
        <div className="text-center text-muted-foreground">
          <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
            <Send className="h-12 w-12" />
          </div>
          <h3 className="text-lg font-medium mb-2">เลือกแชทเพื่อเริ่มการสนทนา</h3>
          <p className="text-sm">เลือกแชทจากรายการด้านซ้ายเพื่อดูและตอบกลับข้อความ</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-card">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-card/80 backdrop-blur">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Avatar className="h-10 w-10">
              <AvatarImage src={chat.customer.avatar} alt={chat.customer.name} />
              <AvatarFallback>{chat.customer.name.charAt(0)}</AvatarFallback>
            </Avatar>
            {chat.customer.isOnline && (
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-success rounded-full border-2 border-card" />
            )}
          </div>
          
          <div>
            <h2 className="font-semibold text-foreground">{chat.customer.name}</h2>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <span>{platformNames[chat.customer.platform]}</span>
              <span>•</span>
              <span>
                {chat.customer.isOnline ? 'ออนไลน์' : 
                 `ออนไลน์ล่าสุด ${formatDistanceToNow(chat.customer.lastSeen, { locale: th })} ที่แล้ว`}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="icon">
            <Phone className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon">
            <Video className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon">
            <Info className="h-4 w-4" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onUpdateChatStatus?.(chat.id, 'pending')}>
                กำลังดำเนินการ
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onUpdateChatStatus?.(chat.id, 'resolved')}>
                ปิดแชท
              </DropdownMenuItem>
              <DropdownMenuItem className="text-destructive">
                บล็อกลูกค้า
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {chat.messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Quick Templates */}
      {showTemplates && (
        <div className="p-4 border-t border-border bg-muted/50">
          <div className="grid grid-cols-2 gap-2">
            {quickTemplates.map((template) => (
              <Button
                key={template.id}
                variant="outline"
                size="sm"
                className="justify-start text-left h-auto p-3"
                onClick={() => handleTemplateSelect(template)}
              >
                <div>
                  <div className="font-medium text-sm">{template.title}</div>
                  <div className="text-xs text-muted-foreground truncate">
                    {template.content.substring(0, 50)}...
                  </div>
                </div>
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-4 border-t border-border bg-card/80 backdrop-blur">
        <div className="flex items-end space-x-2">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setShowTemplates(!showTemplates)}
            className={showTemplates ? 'bg-accent' : ''}
          >
            <Paperclip className="h-4 w-4" />
          </Button>
          
          <div className="flex-1">
            <Input
              ref={inputRef}
              placeholder="พิมพ์ข้อความ..."
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              onKeyPress={handleKeyPress}
              className="resize-none"
            />
          </div>
          
          <Button variant="ghost" size="icon">
            <Smile className="h-4 w-4" />
          </Button>
          
          <Button 
            onClick={handleSendMessage}
            disabled={!messageInput.trim()}
            className="chat-gradient"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

function MessageBubble({ message }: { message: Message }) {
  const isFromCustomer = message.isFromCustomer;
  
  return (
    <div className={`flex ${isFromCustomer ? 'justify-start' : 'justify-end'}`}>
      <div
        className={`max-w-[70%] p-3 rounded-lg message-shadow ${
          isFromCustomer 
            ? 'bg-muted text-foreground' 
            : 'chat-gradient text-primary-foreground'
        }`}
      >
        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
        <div className={`flex items-center justify-end mt-1 space-x-1 text-xs ${
          isFromCustomer ? 'text-muted-foreground' : 'text-primary-foreground/70'
        }`}>
          <span>{format(message.timestamp, 'HH:mm')}</span>
          {!isFromCustomer && (
            <span className={message.isRead ? 'text-success' : 'text-warning'}>
              {message.isRead ? '✓✓' : '✓'}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}