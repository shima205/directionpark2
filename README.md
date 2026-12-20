# دیکته پارک – پروژه اندروید (Capacitor)

## روش ۱: ساخت APK در ابر (بدون Android Studio)
1. یک مخزن خالی در GitHub بسازید و محتوای این پوشه را در شاخه `main` آپلود کنید.
2. به تب Actions بروید و workflow با نام «Build APK» را اجرا کنید (یا با push خودکار اجرا می‌شود).
3. پس از پایان، فایل `dictation-park-apk` را از بخش Artifacts دانلود کنید و `app-debug.apk` را روی گوشی نصب کنید.

## روش ۲: روی کامپیوتر خودتان
نیازمند Node 22 و JDK 21 و Android SDK:
```
npm install
npm run prepare:web
npx cap add android
npm run assets
npx cap sync android
npx cap open android      # ساخت و اجرا از Android Studio
```
بعد از هر تغییر در `www/index.html` فقط `npm run sync` را بزنید.

## نکته‌ها
- صدا: برنامه از افزونه Text-to-Speech استفاده می‌کند. روی گوشی باید «Speech Services by Google» نصب و بسته صوتی فارسی دانلود شده باشد.
- ورود کلمه: قالب اکسل در `template/words-template.xlsx` است (ستون‌ها: پایه | درس | کلمه | جمله). از بخش والدین، رمز پیش‌فرض ۱۲۳۴.
- برای انتشار در بازار/پلی‌استور باید نسخه release امضاشده بسازید و رمز پیش‌فرض را تغییر دهید.
