import { Chat, Customer, Message } from '../types/chat';

const customers: Customer[] = [
  {
    id: '1',
    name: 'นิติพงษ์ สุวรรณ',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    platform: 'facebook',
    lastSeen: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
    isOnline: true,
  },
  {
    id: '2', 
    name: 'สุภาพร จันทร์เพ็ญ',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=100&h=100&fit=crop&crop=face',
    platform: 'instagram',
    lastSeen: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
    isOnline: false,
  },
  {
    id: '3',
    name: 'อานนท์ พรหมจักร์',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    platform: 'line',
    lastSeen: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
    isOnline: false,
  },
  {
    id: '4',
    name: 'วิภาดา เจริญสุข',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    platform: 'whatsapp',
    lastSeen: new Date(Date.now() - 1000 * 60 * 2), // 2 minutes ago
    isOnline: true,
  },
];

const sampleMessages: { [chatId: string]: Message[] } = {
  '1': [
    {
      id: '1-1',
      content: 'สวัสดีครับ อยากสอบถามเรื่องการจัดส่งสินค้าครับ',
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      isFromCustomer: true,
      isRead: true,
    },
    {
      id: '1-2',
      content: 'สวัสดีค่ะ สามารถแจ้งหมายเลขออเดอร์ให้ทางเราได้ไหมคะ',
      timestamp: new Date(Date.now() - 1000 * 60 * 28),
      isFromCustomer: false,
      isRead: true,
    },
    {
      id: '1-3',
      content: 'หมายเลขออเดอร์ #12345 ครับ สั่งไปเมื่อ 3 วันที่แล้วครับ',
      timestamp: new Date(Date.now() - 1000 * 60 * 25),
      isFromCustomer: true,
      isRead: true,
    },
    {
      id: '1-4',
      content: 'ขอบคุณค่ะ ตอนนี้สินค้าอยู่ในระหว่างการจัดส่งแล้วค่ะ คาดว่าจะได้รับพรุ่งนี้ค่ะ',
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
      isFromCustomer: false,
      isRead: false,
    },
  ],
  '2': [
    {
      id: '2-1',
      content: 'สินค้าที่สั่งมาไม่ตรงกับที่โฆษณาเลย 😞',
      timestamp: new Date(Date.now() - 1000 * 60 * 45),
      isFromCustomer: true,
      isRead: true,
    },
    {
      id: '2-2',
      content: 'ขออภัยค่ะ สามารถส่งรูปภาพสินค้าที่ได้รับมาให้เราดูได้ไหมคะ',
      timestamp: new Date(Date.now() - 1000 * 60 * 40),
      isFromCustomer: false,
      isRead: true,
    },
  ],
  '3': [
    {
      id: '3-1',
      content: 'เวลาไหนที่ร้านเปิดบ้างครับ',
      timestamp: new Date(Date.now() - 1000 * 60 * 90),
      isFromCustomer: true,
      isRead: false,
    },
  ],
  '4': [
    {
      id: '4-1',
      content: 'มีโปรโมชั่นอะไรบ้างคะ',
      timestamp: new Date(Date.now() - 1000 * 60 * 10),
      isFromCustomer: true,
      isRead: false,
    },
  ],
};

export const mockChats: Chat[] = [
  {
    id: '1',
    customer: customers[0],
    messages: sampleMessages['1'],
    status: 'pending',
    assignedTo: 'สมชาย ใจดี',
    tags: ['shipping', 'order-status'],
    priority: 'medium',
    internalNotes: [
      {
        id: 'note-1',
        content: 'ลูกค้าติดตามออเดอร์ #12345 - ตอบแล้วว่าจัดส่งแล้ว',
        author: 'สมชาย ใจดี',
        timestamp: new Date(Date.now() - 1000 * 60 * 5),
      },
    ],
    lastActivity: new Date(Date.now() - 1000 * 60 * 5),
  },
  {
    id: '2',
    customer: customers[1],
    messages: sampleMessages['2'],
    status: 'unread',
    tags: ['complaint', 'product-issue'],
    priority: 'high',
    internalNotes: [],
    lastActivity: new Date(Date.now() - 1000 * 60 * 40),
  },
  {
    id: '3',
    customer: customers[2],
    messages: sampleMessages['3'],
    status: 'unread',
    tags: ['general-inquiry'],
    priority: 'low',
    internalNotes: [],
    lastActivity: new Date(Date.now() - 1000 * 60 * 90),
  },
  {
    id: '4',
    customer: customers[3],
    messages: sampleMessages['4'],
    status: 'unread',
    tags: ['promotion', 'sales'],
    priority: 'medium',
    internalNotes: [],
    lastActivity: new Date(Date.now() - 1000 * 60 * 10),
  },
];

export const quickTemplates = [
  {
    id: '1',
    title: 'ขอบคุณที่ติดต่อ',
    content: 'สวัสดีค่ะ ขอบคุณที่ติดต่อเข้ามานะคะ ทางเราจะดำเนินการช่วยเหลือคุณทันทีค่ะ',
  },
  {
    id: '2', 
    title: 'ขอข้อมูลเพิ่มเติม',
    content: 'สามารถแจ้งรายละเอียดเพิ่มเติมให้ทางเราได้ไหมคะ เพื่อที่เราจะได้ช่วยเหลือคุณได้อย่างถูกต้องค่ะ',
  },
  {
    id: '3',
    title: 'ตรวจสอบออเดอร์',
    content: 'สามารถแจ้งหมายเลขออเดอร์หรือเบอร์โทรศัพท์ที่ใช้สั่งซื้อให้ทางเราได้ไหมคะ เราจะตรวจสอบสถานะให้ทันทีค่ะ',
  },
  {
    id: '4',
    title: 'ปิดการสนทนา',
    content: 'ขอบคุณมากค่ะ หากมีข้อสงสัยเพิ่มเติม สามารถติดต่อกลับมาได้ตลอดเวลานะคะ ขอให้เป็นวันที่ดีค่ะ 😊',
  },
];