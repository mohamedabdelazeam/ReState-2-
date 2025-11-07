# إعداد ملف .env للـ Frontend

## إنشاء ملف .env

في المجلد الرئيسي (`Test_Realstate`)، أنشئ ملف `.env`:

### للمحاكي/المحاكيات:
```
EXPO_PUBLIC_API_URL=http://localhost:5000/api
```

### للـ Android Emulator:
```
EXPO_PUBLIC_API_URL=http://10.0.2.2:5000/api
```

### للـ iOS Simulator:
```
EXPO_PUBLIC_API_URL=http://localhost:5000/api
```

### للجهاز الحقيقي:
1. ابحث عن IP address للكمبيوتر:
   - Windows: `ipconfig` في PowerShell
   - Mac/Linux: `ifconfig` في Terminal
2. استخدم:
```
EXPO_PUBLIC_API_URL=http://YOUR_IP:5000/api
```

## مثال:
إذا كان IP address هو `192.168.1.100`:
```
EXPO_PUBLIC_API_URL=http://192.168.1.100:5000/api
```

## بعد إنشاء ملف .env:

أعد تشغيل التطبيق:
```bash
npx expo start --clear
```

