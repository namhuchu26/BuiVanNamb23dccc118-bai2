import React, { createContext, useState, useEffect, useContext } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User
} from 'firebase/auth';
import { doc, setDoc, updateDoc, serverTimestamp, getDoc } from 'firebase/firestore';
import { auth, db } from '@/config/firebase';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Helper function để convert Firebase error codes sang tiếng Việt
const getAuthErrorMessage = (errorCode: string): string => {
  switch (errorCode) {
    case 'auth/invalid-email':
      return 'Email không hợp lệ';
    case 'auth/user-disabled':
      return 'Tài khoản đã bị vô hiệu hóa';
    case 'auth/user-not-found':
      return 'Email chưa được đăng ký';
    case 'auth/wrong-password':
      return 'Mật khẩu không chính xác';
    case 'auth/email-already-in-use':
      return 'Email đã được sử dụng';
    case 'auth/weak-password':
      return 'Mật khẩu quá yếu (tối thiểu 6 ký tự)';
    case 'auth/network-request-failed':
      return 'Lỗi kết nối mạng';
    case 'auth/too-many-requests':
      return 'Quá nhiều lần thử. Vui lòng thử lại sau';
    case 'auth/invalid-credential':
      return 'Email hoặc mật khẩu không đúng';
    default:
      return 'Đã xảy ra lỗi. Vui lòng thử lại';
  }
};

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, displayName: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      
      if (user) {
        // Kiểm tra và tạo user document nếu chưa tồn tại
        const userDocRef = doc(db, 'users', user.uid);
        const userDoc = await getDoc(userDocRef);
        
        if (!userDoc.exists()) {
          // Tạo document mới nếu chưa có
          await setDoc(userDocRef, {
            uid: user.uid,
            email: user.email,
            displayName: user.displayName || user.email?.split('@')[0] || 'User',
            photoURL: user.photoURL || null,
            status: 'online',
            createdAt: serverTimestamp(),
            lastSeen: serverTimestamp()
          });
        } else {
          // Cập nhật trạng thái online nếu đã có
          await updateDoc(userDocRef, {
            status: 'online',
            lastSeen: serverTimestamp()
          });
        }
        
        await AsyncStorage.setItem('user', JSON.stringify(user));
      } else {
        await AsyncStorage.removeItem('user');
      }
      
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const login = async (email: string, password: string) => {
    try {
      console.log('Đang đăng nhập với email:', email);
      const result = await signInWithEmailAndPassword(auth, email, password);
      console.log('Đăng nhập thành công, UID:', result.user.uid);
      
      // Kiểm tra và cập nhật/tạo user document
      const userDocRef = doc(db, 'users', result.user.uid);
      const userDoc = await getDoc(userDocRef);
      
      if (!userDoc.exists()) {
        console.log('Tạo user document mới');
        await setDoc(userDocRef, {
          uid: result.user.uid,
          email: result.user.email,
          displayName: result.user.displayName || result.user.email?.split('@')[0] || 'User',
          photoURL: result.user.photoURL || null,
          status: 'online',
          createdAt: serverTimestamp(),
          lastSeen: serverTimestamp()
        });
      } else {
        console.log('Cập nhật trạng thái online');
        await updateDoc(userDocRef, {
          status: 'online',
          lastSeen: serverTimestamp()
        });
      }
      console.log('Hoàn tất đăng nhập');
    } catch (error: any) {
      console.error('Lỗi đăng nhập:', error);
      const errorMessage = getAuthErrorMessage(error.code);
      throw new Error(errorMessage);
    }
  };

  const register = async (email: string, password: string, displayName: string) => {
    try {
      console.log('Đang đăng ký với email:', email);
      const result = await createUserWithEmailAndPassword(auth, email, password);
      console.log('Tạo tài khoản thành công, UID:', result.user.uid);
      
      // Tạo document user trong Firestore
      await setDoc(doc(db, 'users', result.user.uid), {
        uid: result.user.uid,
        email: email,
        displayName: displayName,
        photoURL: null,
        status: 'online',
        createdAt: serverTimestamp(),
        lastSeen: serverTimestamp()
      });
      console.log('Hoàn tất đăng ký');
    } catch (error: any) {
      console.error('Lỗi đăng ký:', error);
      const errorMessage = getAuthErrorMessage(error.code);
      throw new Error(errorMessage);
    }
  };

  const logout = async () => {
    try {
      if (user) {
        // Cập nhật trạng thái offline trước khi đăng xuất
        await updateDoc(doc(db, 'users', user.uid), {
          status: 'offline',
          lastSeen: serverTimestamp()
        });
      }
      await signOut(auth);
    } catch (error) {
      throw error;
    }
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
