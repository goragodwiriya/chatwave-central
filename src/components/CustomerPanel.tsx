import { useState } from 'react';
import { User, MapPin, Calendar, Tag, MessageSquare, Edit3, Save, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Chat } from '@/types/chat';
import { formatDistanceToNow, format } from 'date-fns';
import { th } from 'date-fns/locale';

interface CustomerPanelProps {
  chat: Chat | null;
  onAssignChat?: (chatId: string, assignee: string) => void;
  onAddTag?: (chatId: string, tag: string) => void;
  onRemoveTag?: (chatId: string, tag: string) => void;
  onAddNote?: (chatId: string, note: string) => void;
}

const platformIcons = {
  facebook: '📘',
  instagram: '📷', 
  whatsapp: '💬',
  line: '💚',
};

const priorityColors = {
  low: 'bg-green-100 text-green-800',
  medium: 'bg-yellow-100 text-yellow-800', 
  high: 'bg-red-100 text-red-800',
};

const priorityLabels = {
  low: 'ต่ำ',
  medium: 'ปานกลาง',
  high: 'สูง',
};

export function CustomerPanel({ chat, onAssignChat, onAddTag, onRemoveTag, onAddNote }: CustomerPanelProps) {
  const [isEditingAssignee, setIsEditingAssignee] = useState(false);
  const [newAssignee, setNewAssignee] = useState('');
  const [newTag, setNewTag] = useState('');
  const [newNote, setNewNote] = useState('');

  if (!chat) {
    return (
      <div className="flex items-center justify-center h-full bg-card border-l border-border">
        <div className="text-center text-muted-foreground">
          <User className="h-12 w-12 mx-auto mb-2" />
          <p className="text-sm">เลือกแชทเพื่อดูข้อมูลลูกค้า</p>
        </div>
      </div>
    );
  }

  const handleAssigneeSubmit = () => {
    if (newAssignee.trim()) {
      onAssignChat?.(chat.id, newAssignee);
      setIsEditingAssignee(false);
      setNewAssignee('');
    }
  };

  const handleAddTag = () => {
    if (newTag.trim() && !chat.tags.includes(newTag)) {
      onAddTag?.(chat.id, newTag);
      setNewTag('');
    }
  };

  const handleAddNote = () => {
    if (newNote.trim()) {
      onAddNote?.(chat.id, newNote);
      setNewNote('');
    }
  };

  return (
    <div className="w-80 bg-card border-l border-border flex flex-col">
      <ScrollArea className="flex-1">
        <div className="p-6 space-y-6">
          {/* Customer Profile */}
          <div className="text-center">
            <Avatar className="h-20 w-20 mx-auto mb-3">
              <AvatarImage src={chat.customer.avatar} alt={chat.customer.name} />
              <AvatarFallback className="text-lg">{chat.customer.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <h3 className="font-semibold text-lg text-foreground">{chat.customer.name}</h3>
            <div className="flex items-center justify-center space-x-1 text-sm text-muted-foreground mt-1">
              <span>{platformIcons[chat.customer.platform]}</span>
              <span>{chat.customer.platform.toUpperCase()}</span>
            </div>
            <div className="flex items-center justify-center mt-2">
              <div className={`w-2 h-2 rounded-full mr-2 ${chat.customer.isOnline ? 'bg-success' : 'bg-muted'}`} />
              <span className="text-sm text-muted-foreground">
                {chat.customer.isOnline ? 'ออนไลน์' : 
                 `ออฟไลน์ ${formatDistanceToNow(chat.customer.lastSeen, { locale: th })} ที่แล้ว`}
              </span>
            </div>
          </div>

          <Separator />

          {/* Chat Info */}
          <div>
            <h4 className="font-medium text-foreground mb-3 flex items-center">
              <MessageSquare className="h-4 w-4 mr-2" />
              ข้อมูลแชท
            </h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">สถานะ:</span>
                <Badge className={`status-${chat.status}`}>
                  {chat.status === 'unread' ? 'ยังไม่อ่าน' :
                   chat.status === 'pending' ? 'กำลังดำเนินการ' : 'เสร็จสิ้น'}
                </Badge>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">ความสำคัญ:</span>
                <Badge className={priorityColors[chat.priority]}>
                  {priorityLabels[chat.priority]}
                </Badge>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">ข้อความ:</span>
                <span className="text-sm font-medium">{chat.messages.length}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">อัปเดตล่าสุด:</span>
                <span className="text-sm">{format(chat.lastActivity, 'dd/MM/yy HH:mm')}</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Assignment */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-foreground flex items-center">
                <User className="h-4 w-4 mr-2" />
                ผู้รับผิดชอบ
              </h4>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  setIsEditingAssignee(!isEditingAssignee);
                  setNewAssignee(chat.assignedTo || '');
                }}
              >
                <Edit3 className="h-3 w-3" />
              </Button>
            </div>

            {isEditingAssignee ? (
              <div className="flex space-x-2">
                <Input
                  placeholder="ชื่อผู้รับผิดชอบ"
                  value={newAssignee}
                  onChange={(e) => setNewAssignee(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAssigneeSubmit()}
                />
                <Button size="icon" variant="ghost" onClick={handleAssigneeSubmit}>
                  <Save className="h-3 w-3" />
                </Button>
                <Button size="icon" variant="ghost" onClick={() => setIsEditingAssignee(false)}>
                  <X className="h-3 w-3" />
                </Button>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                {chat.assignedTo || 'ยังไม่มีผู้รับผิดชอบ'}
              </p>
            )}
          </div>

          <Separator />

          {/* Tags */}
          <div>
            <h4 className="font-medium text-foreground mb-3 flex items-center">
              <Tag className="h-4 w-4 mr-2" />
              แท็ก
            </h4>
            
            <div className="flex flex-wrap gap-2 mb-3">
              {chat.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="cursor-pointer hover:bg-destructive hover:text-destructive-foreground">
                  <span onClick={() => onRemoveTag?.(chat.id, tag)}>
                    {tag} ×
                  </span>
                </Badge>
              ))}
            </div>

            <div className="flex space-x-2">
              <Input
                placeholder="เพิ่มแท็ก..."
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
              />
              <Button size="icon" variant="outline" onClick={handleAddTag}>
                +
              </Button>
            </div>
          </div>

          <Separator />

          {/* Internal Notes */}
          <div>
            <h4 className="font-medium text-foreground mb-3 flex items-center">
              <Edit3 className="h-4 w-4 mr-2" />
              บันทึกภายใน
            </h4>

            {chat.internalNotes.length > 0 && (
              <div className="space-y-3 mb-4">
                {chat.internalNotes.map((note) => (
                  <div key={note.id} className="bg-muted p-3 rounded-md">
                    <p className="text-sm text-foreground">{note.content}</p>
                    <div className="flex justify-between items-center mt-2 text-xs text-muted-foreground">
                      <span>{note.author}</span>
                      <span>{format(note.timestamp, 'dd/MM/yy HH:mm')}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="space-y-2">
              <Textarea
                placeholder="เพิ่มบันทึก..."
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                rows={3}
              />
              <Button 
                onClick={handleAddNote} 
                disabled={!newNote.trim()}
                className="w-full"
                variant="outline"
              >
                เพิ่มบันทึก
              </Button>
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}