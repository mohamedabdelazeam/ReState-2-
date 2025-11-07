# 🚀 Quick Start Guide

## الخطوات السريعة للتشغيل

### 1️⃣ Backend Setup

```bash
# انتقل إلى مجلد backend
cd backend

# تثبيت المكتبات
npm install

# إنشاء ملف .env
# انسخ .env.example إلى .env
# Windows PowerShell:
Copy-Item .env.example .env

# Linux/Mac:
cp .env.example .env

# شغّل السيرفر
npm run dev
```

السيرفر سيعمل على: `http://localhost:5000`

### 2️⃣ Frontend Setup

```bash
# في المجلد الرئيسي (Test_Realstate)
# تثبيت المكتبات المطلوبة
npx expo install expo-secure-store

# تثبيت جميع المكتبات
npm install

# شغّل التطبيق
npm start
```

### 3️⃣ اختبار الاتصال

1. افتح التطبيق على هاتفك أو المحاكي
2. اذهب إلى صفحة Sign In
3. اضغط على "Continue with Google"
4. يجب أن يعمل تسجيل الدخول ويتم توجيهك إلى الصفحة الرئيسية

## 📱 إعدادات الشبكة

### للمحاكي (Emulator):
- **Android Emulator**: استخدم `http://10.0.2.2:5000/api`
- **iOS Simulator**: استخدم `http://localhost:5000/api`

### للهاتف الحقيقي:
1. تأكد أن الهاتف والكمبيوتر على نفس الشبكة
2. ابحث عن IP address للكمبيوتر:
   - Windows: `ipconfig` في PowerShell
   - Mac/Linux: `ifconfig` في Terminal
3. استخدم: `http://YOUR_IP:5000/api`

### مثال على ملف .env (Frontend):
```
EXPO_PUBLIC_API_URL=http://localhost:5000/api
```

## ✅ التحقق من أن كل شيء يعمل

1. **Backend Health Check:**
   - افتح المتصفح: `http://localhost:5000/api/health`
   - يجب أن ترى: `{"status":"OK","message":"Server is running"}`

2. **Frontend:**
   - شغّل `npm start` في المجلد الرئيسي
   - افتح التطبيق على المحاكي/الهاتف
   - جرب تسجيل الدخول

## 🐛 حل المشاكل

### Backend لا يعمل:
- تأكد أن البورت 5000 غير مستخدم
- تحقق من ملف `.env`
- تأكد من تثبيت جميع المكتبات: `npm install`

### Frontend لا يتصل بـ Backend:
- تحقق من `EXPO_PUBLIC_API_URL` في ملف `.env`
- تأكد أن السيرفر يعمل
- للهاتف الحقيقي، استخدم IP address بدلاً من localhost

### مشاكل في المصادقة:
- تأكد من تثبيت `expo-secure-store`
- تأكد من أن السيرفر يعمل
- تحقق من console للأخطاء

## 📚 الملفات المهمة

- `backend/server.js` - السيرفر الرئيسي
- `backend/routes/auth.js` - مسارات المصادقة
- `backend/routes/properties.js` - مسارات العقارات
- `lib/api.ts` - API helpers للـ frontend
- `contexts/AuthContext.tsx` - إدارة حالة المستخدم
- `app/sign-in.tsx` - صفحة تسجيل الدخول

## 🎯 الخطوات التالية

1. ✅ Backend جاهز ويعمل
2. ✅ Frontend متصل بـ Backend
3. ✅ تسجيل الدخول يعمل
4. 🔄 يمكنك الآن إضافة المزيد من الميزات!

