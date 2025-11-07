# 🚀 تشغيل Node.js Backend

## الخطوات السريعة:

### 1️⃣ شغّل Backend Server:

```bash
# انتقل إلى مجلد backend
cd backend

# تثبيت المكتبات (إذا لم تكن مثبتة)
npm install

# شغّل السيرفر
npm start
```

أو للتطوير مع auto-reload:
```bash
npm run dev
```

السيرفر سيعمل على: `http://localhost:5000`

### 2️⃣ شغّل Frontend:

في Terminal جديد:
```bash
# في المجلد الرئيسي (Test_Realstate)
npm start
```

### 3️⃣ اختبار الاتصال:

1. افتح المتصفح: `http://localhost:5000/api/health`
2. يجب أن ترى: `{"status":"OK","message":"Server is running"}`

### 4️⃣ إعداد API URL للـ Frontend:

أنشئ ملف `.env` في المجلد الرئيسي:

```env
EXPO_PUBLIC_API_URL=http://localhost:5000/api
```

**للأجهزة الحقيقية:**
- Android Emulator: `http://10.0.2.2:5000/api`
- iOS Simulator: `http://localhost:5000/api`
- Physical Device: استخدم IP address للكمبيوتر: `http://YOUR_IP:5000/api`

## ✅ التحقق من أن كل شيء يعمل:

1. Backend يعمل على `http://localhost:5000`
2. Frontend يعمل ويمكنك فتح التطبيق
3. جرب Sign Up أو Sign In
4. يجب أن يعمل تسجيل الدخول الآن!

## 🎯 الميزات المتاحة:

- ✅ Sign Up (Email/Password)
- ✅ Sign In (Email/Password)
- ✅ Google Sign-In (Mock)
- ✅ Get Properties
- ✅ Get Single Property
- ✅ User Profile

كل شيء جاهز الآن! 🎉

