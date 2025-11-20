export interface User {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string | null;
  status: 'online' | 'offline';
  lastSeen: any;
}

export interface Message {
  id: string;
  text?: string;
  imageUrl?: string;
  fileUrl?: string;
  fileName?: string;
  senderId: string;
  senderName: string;
  senderPhoto?: string;
  timestamp: any;
  conversationId: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  participants: string[];
  participantDetails: { [key: string]: User };
  lastMessage?: Message;
  lastMessageTime: any;
  unreadCount: { [key: string]: number };
}
