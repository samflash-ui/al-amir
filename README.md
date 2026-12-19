# موقع الأمير تك

متجر ألعاب ولابتوبات وأجهزة وصيانة، مع حسابات زبائن ولوحة إدارة. موقع ثابت (HTML/CSS/JS) يُستضاف على GitHub Pages ويتصل بقاعدة بيانات Supabase.

## الأقسام
الألعاب (PS5 وPS4 وPS3 وPC) | الأجهزة والإكسسوارات | اللابتوبات | العروض | الصيانة والخدمات | اتصل بنا (مع الخريطة) | حسابي | السلة

## بنية المشروع
```
index.html            واجهة الموقع
admin.html            لوحة الإدارة (تسجيل دخول المدير)
SETUP.md              خطوات تفعيل قاعدة البيانات وتسجيل الدخول  <-- ابدأ من هنا
supabase/schema.sql   إنشاء الجداول وسياسات الحماية
supabase/seed.sql     بيانات أولية (أمثلة)
assets/css/style.css
assets/js/config.js   ضع هنا قيمتي Supabase
assets/js/db.js  app.js  admin.js
assets/js/data.js     بيانات احتياطية تُعرض إذا لم تُربط القاعدة
assets/img/           الشعار (logo.png فاتح، logo-color.png ملوّن) والأيقونة
assets/img/products/  صور محلية اختيارية
```

## التشغيل على جهازك
افتح `index.html` بالنقر المزدوج. إن لم تعمل بعض الأمور شغّل `python -m http.server 8000` في مجلد المشروع وافتح `http://localhost:8000`.

## الرفع على GitHub
1. أنشئ مستودعاً عاماً باسم `al-amir-tech`.
2. ارفع كل المحتويات مع مجلداتها (Add file ثم Upload files) واضغط Commit.
3. من Settings ثم Pages اختر Branch: `main` والمجلد `/ (root)` ثم Save.
4. الرابط: `https://اسم-المستخدم.github.io/al-amir-tech/`

## تفعيل الحسابات والقاعدة
اتبع **SETUP.md**. بعد الربط تُدار كل البيانات من `admin.html` دون رفع ملفات.
