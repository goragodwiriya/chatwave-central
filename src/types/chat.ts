export interface Customer {
  id: string;
  name: string;
  avatar: string;
  platform: 'facebook' | 'instagram' | 'whatsapp' | 'line';
  lastSeen: Date;
  isOnline: boolean;
}

export interface Message {
  id: string;
  content: string;
  timestamp: Date;
  isFromCustomer: boolean;
  isRead: boolean;
  attachments?: Attachment[];
}

export interface Attachment {
  id: string;
  type: 'image' | 'video' | 'document';
  url: string;
  name: string;
}

export interface InternalNote {
  id: string;
  content: string;
  author: string;
  timestamp: Date;
}

export interface Chat {
  id: string;
  customer: Customer;
  messages: Message[];
  status: 'unread' | 'pending' | 'resolved';
  assignedTo?: string;
  tags: string[];
  priority: 'low' | 'medium' | 'high';
  internalNotes: InternalNote[];
  lastActivity: Date;
}

export interface ChatFilter {
  status?: Chat['status'];
  platform?: Customer['platform'];
  assignedTo?: string;
  priority?: Chat['priority'];
  search?: string;
}