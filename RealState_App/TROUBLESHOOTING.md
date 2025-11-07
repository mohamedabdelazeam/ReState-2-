# 🔧 استكشاف المشاكل

## التحقق من أن Backend يعمل:

### 1. افتح Terminal جديد وجرب:
```bash
cd backend
node server.js
```

يجب أن ترى:
```
🚀 Server running on http://localhost:5000
📡 API available at http://localhost:5000/api
```

### 2. افتح المتصفح على:
```
http://localhost:5000/api/health
```

يجب أن ترى:
```json
{"status":"OK","message":"Server is running"}
```

### 3. اختبر API مباشرة:
```bash
# في Terminal جديد
curl http://localhost:5000/api/auth/google -X POST -H "Content-Type: application/json" -d "{\"email\":\"test@example.com\"}"
```

## إذا كان Backend لا يعمل:

### تحقق من:
1. المكتبات مثبتة: `cd backend && npm install`
2. البورت 5000 غير مستخدم
3. لا توجد أخطاء في Terminal

## إذا كان Frontend لا يتصل بـ Backend:

### 1. أنشئ ملف `.env` في المجلد الرئيسي:
```
EXPO_PUBLIC_API_URL=http://localhost:5000/api
```

### 2. للـ Android Emulator:
```
EXPO_PUBLIC_API_URL=http://10.0.2.2:5000/api
```

### 3. للـ iOS Simulator:
```
EXPO_PUBLIC_API_URL=http://localhost:5000/api
```

### 4. للجهاز الحقيقي:
- ابحث عن IP address للكمبيوتر:
  - Windows: `ipconfig` في PowerShell
  - Mac/Linux: `ifconfig` في Terminal
- استخدم: `http://YOUR_IP:5000/api`

## إعادة تشغيل كل شيء:

1. **أوقف Backend** (Ctrl+C في Terminal)
2. **أعد تشغيل Backend:**
   ```bash
   cd backend
   node server.js
   ```

3. **أعد تشغيل Frontend:**
   ```bash
   npx expo start --clear
   ```

## الأخطاء الشائعة:

### "Network request failed"
- تأكد أن Backend يعمل
- تأكد من URL الصحيح في `.env`
- للجهاز الحقيقي، استخدم IP address بدلاً من localhost

### "Invalid Origin"
- هذا خطأ من Appwrite (لم نعد نستخدمه)
- تأكد من أن `AuthContext` يستخدم `authAPI` وليس `account` من Appwrite

### "Cannot connect to server"
- تأكد أن Backend يعمل على Port 5000
- تأكد من Firewall settings
- للجهاز الحقيقي، تأكد أن الكمبيوتر والجهاز على نفس الشبكة

