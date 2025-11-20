# 💬 ChatTime - Real-time Chat App

<div align="center">
  <img src="./assets/images/icon.png" alt="ChatTime Logo" width="120"/>
  
  <p>Ứng dụng chat real-time được xây dựng bằng React Native & Firebase</p>
  
  [![React Native](https://img.shields.io/badge/React%20Native-0.76-blue.svg)](https://reactnative.dev/)
  [![Expo](https://img.shields.io/badge/Expo-52.0-black.svg)](https://expo.dev/)
  [![Firebase](https://img.shields.io/badge/Firebase-11.1-orange.svg)](https://firebase.google.com/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
</div>

---

## 📱 Giới thiệu

**ChatTime** là ứng dụng nhắn tin real-time với đầy đủ tính năng cơ bản của một ứng dụng chat hiện đại:

- 💬 Gửi/nhận tin nhắn real-time
- 👥 Tìm kiếm và chat với bạn bè
- 🔔 Badge tin nhắn chưa đọc
- 🟢 Trạng thái online/offline
- 🎨 Giao diện đẹp, hiện đại
- 🔐 Bảo mật với Firebase Authentication

---

## ✨ Tính năng

### ✅ Đã hoàn thành
- [x] Đăng ký/đăng nhập bằng Email & Password
- [x] Tìm kiếm người dùng theo email
- [x] Tạo cuộc hội thoại mới
- [x] Gửi/nhận tin nhắn văn bản real-time
- [x] Danh sách hội thoại với tin nhắn mới nhất
- [x] Badge số lượng tin nhắn chưa đọc
- [x] Trạng thái online/offline real-time
- [x] Auto-scroll đến tin nhắn mới nhất
- [x] Responsive UI trên mọi kích thước màn hình

### 🚧 Tính năng bị tắt tạm thời
- [ ] Gửi ảnh (yêu cầu Firebase Blaze Plan)
- [ ] Gửi file đính kèm (yêu cầu Firebase Blaze Plan)

---

## 🚀 Quick Start

### Yêu cầu hệ thống
- Node.js >= 20.11.0
- npm >= 10.0.0
- Git
- Tài khoản Firebase (miễn phí)

### Cài đặt

```bash
# 1. Clone repository
git clone https://github.com/YOUR_USERNAME/chatTime.git
cd chatTime

# 2. Cài đặt dependencies
npm install

# 3. Cấu hình Firebase
cp config/firebase.ts.example config/firebase.ts
# Sau đó mở firebase.ts và điền Firebase config của bạn

# 4. Chạy app
npx expo start
```

### Chạy trên thiết bị

- **Android:** Nhấn `a` trong terminal (yêu cầu Android Studio)
- **iOS:** Nhấn `i` trong terminal (chỉ macOS, yêu cầu Xcode)
- **Điện thoại:** Quét QR code bằng app Expo Go

---

## 📚 Hướng dẫn chi tiết

| Hướng dẫn | Mô tả |
|-----------|-------|
| **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** | Hướng dẫn setup đầy đủ từ clone repo đến chạy app |
| **[HUONG_DAN_FIREBASE.md](./HUONG_DAN_FIREBASE.md)** | Hướng dẫn tạo và cấu hình Firebase project |
| **[HUONG_DAN_SU_DUNG.md](./HUONG_DAN_SU_DUNG.md)** | Hướng dẫn sử dụng app cho người dùng cuối |
| **[README_FINAL.md](./README_FINAL.md)** | Tổng kết kết quả và tech stack |

---

## 🛠️ Tech Stack

**Frontend:**
- React Native (Expo SDK 52)
- TypeScript
- Expo Router (File-based routing)
- React Context API (State management)

**Backend:**
- Firebase Authentication
- Firebase Firestore (Real-time database)
- Firebase Storage (tạm thời tắt)

**Libraries:**
- `react-native-safe-area-context`
- `@react-native-async-storage/async-storage`
- `expo-image-picker`

---

## 📁 Cấu trúc Project

```
chatTime/
├── app/                     # Screens (Expo Router)
│   ├── login.tsx           # Màn hình đăng nhập/đăng ký
│   ├── conversations.tsx   # Danh sách hội thoại
│   └── chat/[conversationId].tsx  # Màn hình chat
├── config/
│   ├── firebase.ts         # Firebase config (GITIGNORED)
│   └── firebase.ts.example # Mẫu cấu hình
├── contexts/
│   ├── AuthContext.tsx     # Authentication state
│   └── ChatContext.tsx     # Chat state
├── services/
│   └── chatService.ts      # Firestore operations
└── types/
    └── chat.ts             # TypeScript types
```

---

## 🔒 Bảo mật

- ✅ Firebase config không được commit (có trong `.gitignore`)
- ✅ Firestore Security Rules yêu cầu authentication
- ✅ Validation đầy đủ cho email & password
- ✅ Error handling toàn diện

---

## 🐛 Troubleshooting

Gặp vấn đề? Xem:
- [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Phần "Xử lý lỗi thường gặp"
- [Issues](https://github.com/YOUR_USERNAME/chatTime/issues) - Tạo issue mới

---

## 🎓 Học từ project này

Project này phù hợp để học:
- React Native + Expo basics
- Firebase Authentication
- Firestore real-time queries
- React Context API
- TypeScript trong React Native
- File-based routing với Expo Router

---

## 📄 License

Dự án này được tạo cho mục đích học tập. Free to use, modify, and distribute.

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)

---

## 🙏 Acknowledgments

- [Expo](https://expo.dev/)
- [Firebase](https://firebase.google.com/)
- [React Native](https://reactnative.dev/)

---

<div align="center">
  Made with ❤️ using React Native & Firebase
  
  ⭐ Star this repo if you find it helpful!
</div>
