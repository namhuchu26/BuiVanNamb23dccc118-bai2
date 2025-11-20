# 🚀 Hướng Dẫn Chạy ChatTime Từ GitHub

## 📋 Yêu Cầu Hệ Thống

- **Node.js**: >= 20.11.0 ([Download](https://nodejs.org/))
- **npm**: >= 10.0.0 (đi kèm với Node.js)
- **Git**: ([Download](https://git-scm.com/))
- **Expo CLI**: Sẽ được cài tự động
- **Tài khoản Firebase**: Miễn phí ([Firebase Console](https://console.firebase.google.com/))

### Tùy chọn (để chạy trên thiết bị):
- **Android Studio** (cho Android Emulator)
- **Xcode** (cho iOS Simulator - chỉ macOS)
- **Expo Go** app trên điện thoại ([iOS](https://apps.apple.com/app/expo-go/id982107779) / [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))

---

## 📥 BƯỚC 1: Clone Repository

```bash
# Clone repository
git clone https://github.com/YOUR_USERNAME/chatTime.git

# Di chuyển vào thư mục project
cd chatTime

# Cài đặt dependencies
npm install
```

---

## 🔥 BƯỚC 2: Tạo Firebase Project

### 2.1. Tạo Project Mới

1. Truy cập [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"** hoặc **"Create a project"**
3. Nhập tên project (ví dụ: `chattime-app`)
4. (Tùy chọn) Bật/tắt Google Analytics
5. Click **"Create project"**
6. Đợi Firebase tạo xong → Click **"Continue"**

### 2.2. Thêm Web App

1. Trong Firebase Console, click biểu tượng **</>** (Web) ở phần "Get started by adding Firebase to your app"
   - Hoặc: **Settings ⚙️** → **Project settings** → Scroll xuống **"Your apps"** → Click **"</> Web"**

2. Đặt nickname cho app: `ChatTime Web`

3. **KHÔNG** tick vào "Also set up Firebase Hosting"

4. Click **"Register app"**

5. Sao chép toàn bộ object `firebaseConfig`:
   ```javascript
   const firebaseConfig = {
     apiKey: "AIzaSy...",
     authDomain: "chattime-xxx.firebaseapp.com",
     projectId: "chattime-xxx",
     storageBucket: "chattime-xxx.appspot.com",
     messagingSenderId: "123456789",
     appId: "1:123456789:web:abcdef..."
   };
   ```

6. Click **"Continue to console"**

---

## 🔧 BƯỚC 3: Cấu Hình Firebase Config

### 3.1. Tạo file firebase.ts

```bash
# Copy file example
cp config/firebase.ts.example config/firebase.ts
```

### 3.2. Chỉnh sửa firebase.ts

Mở file `config/firebase.ts` và thay thế bằng config từ Firebase Console:

```typescript
const firebaseConfig = {
  apiKey: "AIzaSy...",              // ← Thay bằng của bạn
  authDomain: "chattime-xxx.firebaseapp.com",
  projectId: "chattime-xxx",
  storageBucket: "chattime-xxx.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef..."
};
```

**⚠️ LƯU Ý:** File `firebase.ts` đã được thêm vào `.gitignore`, nên sẽ KHÔNG bị push lên GitHub (bảo mật).

---

## 🔐 BƯỚC 4: Bật Firebase Authentication

### 4.1. Bật Email/Password Authentication

1. Trong Firebase Console, sidebar trái → Click **"Build"** → **"Authentication"**
2. Click **"Get started"**
3. Chọn tab **"Sign-in method"**
4. Click vào **"Email/Password"**
5. Bật công tắc **"Enable"** (chỉ cái đầu tiên, không cần Email link)
6. Click **"Save"**

---

## 🗄️ BƯỚC 5: Tạo Firestore Database

### 5.1. Tạo Database

1. Sidebar trái → **"Build"** → **"Firestore Database"**
2. Click **"Create database"**
3. Chọn **"Start in test mode"** ✅ (cho development)
4. Click **"Next"**
5. Chọn location gần bạn nhất:
   - `asia-southeast1` (Singapore) - Gần Việt Nam nhất
   - Hoặc location khác tùy chọn
6. Click **"Enable"**
7. Đợi Firebase tạo database (1-2 phút)

### 5.2. Cập nhật Security Rules

1. Trong Firestore Database, chọn tab **"Rules"**
2. Thay thế rules hiện tại bằng:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Cho phép đọc/ghi nếu đã đăng nhập
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

3. Click **"Publish"**

**⚠️ Lưu ý:** Rules này chỉ dùng cho development. Trước khi deploy production, cần cập nhật rules chặt chẽ hơn.

---

## 📦 BƯỚC 6: (Tùy chọn) Bật Storage - Để Gửi Ảnh

**⚠️ Yêu cầu:** Nâng cấp lên Firebase **Blaze Plan** (vẫn miễn phí trong giới hạn)

### 6.1. Nâng cấp Firebase Plan

1. Sidebar trái → Click **"Upgrade"** (góc dưới)
2. Chọn **"Blaze - Pay as you go"**
3. Thêm thông tin thanh toán (thẻ tín dụng/debit)
4. **Đặt budget alert** ở $1 để được thông báo nếu có phí
5. Xác nhận

**💰 Chi phí:** 
- Storage: **5GB miễn phí**/tháng
- Firestore: **1GB miễn phí**
- Chỉ tính phí khi vượt quota (app học tập không vượt)

### 6.2. Bật Storage

1. Sidebar trái → **"Build"** → **"Storage"**
2. Click **"Get started"**
3. Chọn **"Start in test mode"**
4. Click **"Next"**
5. Chọn location (giống Firestore)
6. Click **"Done"**

### 6.3. Cập nhật Storage Rules

1. Trong Storage, chọn tab **"Rules"**
2. Thay thế rules:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

3. Click **"Publish"**

### 6.4. Bật Storage trong Code

Mở `config/firebase.ts` và uncomment:

```typescript
import { getStorage } from 'firebase/storage'; // ← Bỏ comment

// ...

export const storage = getStorage(app); // ← Bỏ comment
```

---

## 🏃 BƯỚC 7: Chạy Ứng Dụng

### 7.1. Khởi động Development Server

```bash
# Chạy Expo
npx expo start
```

### 7.2. Chọn Platform

Sau khi server khởi động, bạn có thể:

#### **Option 1: Chạy trên Android Emulator**
- Press `a` trong terminal
- Hoặc scan QR code bằng **Expo Go** app trên Android

#### **Option 2: Chạy trên iOS Simulator (chỉ macOS)**
- Press `i` trong terminal
- Hoặc scan QR code bằng **Expo Go** app trên iPhone

#### **Option 3: Chạy trên Web Browser**
- Press `w` trong terminal
- App sẽ mở ở `http://localhost:8081`

---

## 👥 BƯỚC 8: Test Ứng Dụng

### 8.1. Tạo 2 Tài Khoản Test

**Tài khoản 1:**
```
Email: test1@gmail.com
Password: 123456
Display Name: User 1
```

**Tài khoản 2:**
```
Email: test2@gmail.com
Password: 123456
Display Name: User 2
```

### 8.2. Bắt Đầu Chat

1. Đăng nhập bằng **test2@gmail.com**
2. Click nút **✏️** (New Chat) ở góc phải trên
3. Nhập email: **test1@gmail.com**
4. Click vào User 1 trong kết quả tìm kiếm
5. Gửi tin nhắn: "Hello!"

### 8.3. Test Real-time

1. Đăng xuất (nút 🚪)
2. Đăng nhập bằng **test1@gmail.com**
3. Xem tin nhắn từ User 2
4. Reply lại
5. (Optional) Mở 2 thiết bị cùng lúc để thấy real-time messaging

---

## ✨ Tính Năng

- ✅ Đăng ký/Đăng nhập Firebase Auth
- ✅ Tìm kiếm người dùng theo email
- ✅ Tạo cuộc hội thoại mới
- ✅ Gửi/nhận tin nhắn real-time
- ✅ Danh sách hội thoại
- ✅ Trạng thái online/offline
- ✅ Badge số tin nhắn chưa đọc
- ✅ Timestamp
- ✅ Avatar người dùng
- ⚠️ Gửi ảnh (cần Blaze Plan)

---

## 🐛 Xử Lý Lỗi Thường Gặp

### Lỗi: "Cannot find module 'config/firebase'"

**Nguyên nhân:** Chưa tạo file `firebase.ts`

**Giải pháp:**
```bash
cp config/firebase.ts.example config/firebase.ts
# Sau đó chỉnh sửa với Firebase config của bạn
```

### Lỗi: "Firebase: Error (auth/invalid-api-key)"

**Nguyên nhân:** API key trong `firebase.ts` không đúng

**Giải pháp:** 
1. Vào Firebase Console > Settings > Your apps
2. Copy lại `apiKey` chính xác
3. Paste vào `config/firebase.ts`

### Lỗi: "The query requires an index"

**Nguyên nhân:** Firebase cần index cho query phức tạp

**Giải pháp:** 
1. Click vào link trong error message
2. Firebase sẽ tự động tạo index
3. Đợi 2-5 phút để index được build
4. Reload app

### Lỗi: "expo-image-picker" or "react-native-safe-area-context"

**Nguyên nhân:** Dependencies chưa được cài

**Giải pháp:**
```bash
npm install
# Hoặc
npx expo install expo-image-picker react-native-safe-area-context
```

### App chạy nhưng không kết nối Firebase

**Giải pháp:**
1. Kiểm tra `firebase.ts` đã đúng config chưa
2. Kiểm tra Firebase Console > Authentication đã bật Email/Password chưa
3. Kiểm tra Firestore Database đã được tạo chưa
4. Clear cache: `npx expo start --clear`

---

## 📚 Tài Liệu Tham Khảo

- [Firebase Documentation](https://firebase.google.com/docs)
- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started)

---

## 🤝 Đóng Góp

Nếu bạn muốn đóng góp cho project:

1. Fork repository
2. Tạo branch mới: `git checkout -b feature/AmazingFeature`
3. Commit changes: `git commit -m 'Add some AmazingFeature'`
4. Push to branch: `git push origin feature/AmazingFeature`
5. Mở Pull Request

---

## 📝 License

MIT License - Xem file [LICENSE](LICENSE) để biết thêm chi tiết.

---

## 💬 Hỗ Trợ

Nếu gặp vấn đề, hãy:
1. Kiểm tra [Issues](https://github.com/YOUR_USERNAME/chatTime/issues)
2. Tạo Issue mới nếu chưa có
3. Hoặc liên hệ: your-email@example.com

---

**Happy Coding! 🚀**
