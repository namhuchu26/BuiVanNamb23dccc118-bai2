import { 
  collection, 
  addDoc, 
  query, 
  where, 
  onSnapshot,
  serverTimestamp,
  doc,
  updateDoc,
  getDocs,
  getDoc
} from 'firebase/firestore';
// import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'; // Comment nếu chưa dùng Storage
import { db } from '@/config/firebase'; // Bỏ storage nếu chưa nâng cấp plan
import { Message, Conversation } from '@/types/chat';

export class ChatService {
  // Lấy hoặc tạo conversation giữa 2 người dùng
  static async getOrCreateConversation(userId1: string, userId2: string): Promise<string> {
    const conversationsRef = collection(db, 'conversations');
    
    // Tìm conversation đã tồn tại
    const q = query(
      conversationsRef,
      where('participants', 'array-contains', userId1)
    );
    
    const snapshot = await getDocs(q);
    let conversationId: string | null = null;
    
    snapshot.forEach((doc) => {
      const participants = doc.data().participants;
      if (participants.includes(userId2)) {
        conversationId = doc.id;
      }
    });
    
    // Nếu chưa có, tạo mới
    if (!conversationId) {
      const newConversation = {
        participants: [userId1, userId2],
        lastMessageTime: serverTimestamp(),
        unreadCount: {
          [userId1]: 0,
          [userId2]: 0
        }
      };
      
      const docRef = await addDoc(conversationsRef, newConversation);
      conversationId = docRef.id;
    }
    
    return conversationId;
  }

  // Gửi tin nhắn văn bản
  static async sendMessage(
    conversationId: string,
    senderId: string,
    senderName: string,
    text: string,
    senderPhoto?: string
  ) {
    const messagesRef = collection(db, 'messages');
    
    const message = {
      conversationId,
      senderId,
      senderName,
      senderPhoto: senderPhoto || null,
      text,
      timestamp: serverTimestamp(),
      read: false
    };
    
    await addDoc(messagesRef, message);
    
    // Cập nhật conversation
    await updateDoc(doc(db, 'conversations', conversationId), {
      lastMessageTime: serverTimestamp(),
      lastMessage: message
    });
  }

  // Gửi ảnh (CẦN NÂNG CẤP FIREBASE PLAN ĐỂ DÙNG)
  static async sendImage(
    conversationId: string,
    senderId: string,
    senderName: string,
    imageUri: string,
    senderPhoto?: string
  ) {
    // Tạm thời disable tính năng này nếu chưa nâng cấp Firebase plan
    throw new Error('Tính năng gửi ảnh yêu cầu nâng cấp Firebase Blaze Plan (vẫn miễn phí trong giới hạn)');
  }

  // Lắng nghe tin nhắn real-time
  static subscribeToMessages(
    conversationId: string,
    callback: (messages: Message[]) => void
  ) {
    const messagesRef = collection(db, 'messages');
    // Bỏ orderBy để tránh cần index, sẽ sort ở client
    const q = query(
      messagesRef,
      where('conversationId', '==', conversationId)
    );
    
    return onSnapshot(q, (snapshot) => {
      const messages: Message[] = [];
      snapshot.forEach((doc) => {
        messages.push({ id: doc.id, ...doc.data() } as Message);
      });
      
      // Sort theo timestamp ở client side
      messages.sort((a, b) => {
        const timeA = a.timestamp?.seconds || 0;
        const timeB = b.timestamp?.seconds || 0;
        return timeA - timeB; // Ascending (cũ nhất trước)
      });
      
      callback(messages);
    });
  }

  // Lắng nghe danh sách conversations
  static subscribeToConversations(
    userId: string,
    callback: (conversations: Conversation[]) => void
  ) {
    const conversationsRef = collection(db, 'conversations');
    // Tạm thời bỏ orderBy để tránh cần index, sẽ sort ở client
    const q = query(
      conversationsRef,
      where('participants', 'array-contains', userId)
    );
    
    return onSnapshot(q, async (snapshot) => {
      const conversations: Conversation[] = [];
      
      for (const docSnap of snapshot.docs) {
        const data = docSnap.data();
        
        // Lấy thông tin chi tiết của participants
        const participantDetails: any = {};
        for (const participantId of data.participants) {
          const userDoc = await getDoc(doc(db, 'users', participantId));
          if (userDoc.exists()) {
            participantDetails[participantId] = userDoc.data();
          }
        }
        
        conversations.push({
          id: docSnap.id,
          ...data,
          participantDetails
        } as Conversation);
      }
      
      // Sort theo lastMessageTime ở client side (tránh cần index)
      conversations.sort((a, b) => {
        const timeA = a.lastMessageTime?.seconds || 0;
        const timeB = b.lastMessageTime?.seconds || 0;
        return timeB - timeA; // Descending (mới nhất trước)
      });
      
      callback(conversations);
    });
  }

  // Đánh dấu tin nhắn đã đọc (đơn giản hóa để tránh index)
  static async markAsRead(conversationId: string, userId: string) {
    const messagesRef = collection(db, 'messages');
    // Chỉ dùng 1 where để tránh cần index phức tạp
    const q = query(
      messagesRef,
      where('conversationId', '==', conversationId)
    );
    
    const snapshot = await getDocs(q);
    snapshot.forEach(async (docSnap) => {
      const message = docSnap.data();
      // Filter ở client: chỉ update tin nhắn của người khác chưa đọc
      if (message.senderId !== userId && message.read === false) {
        await updateDoc(doc(db, 'messages', docSnap.id), {
          read: true
        });
      }
    });
  }
}
