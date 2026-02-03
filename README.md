# Car Rental App (SIXT Clone)

تطبيق ويب لتأجير السيارات مبني بـ React + Vite + Tailwind.

## تشغيل المشروع محلياً

```bash
npm install
npm run dev
```

ثم افتح: http://localhost:5173

## البناء للإنتاج

```bash
npm run build
```

الملفات الجاهزة للنشر في مجلد `dist`.

## النشر على Netlify

1. ارفع المشروع إلى GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/rre9/car.git
   git push -u origin main
   ```

2. في [Netlify](https://app.netlify.com):
   - **Add new site** → **Import an existing project**
   - اختر **GitHub** وربط المستودع `rre9/car`
   - الإعدادات (يتم قراءتها من `netlify.toml` تلقائياً):
     - **Build command:** `npm run build`
     - **Publish directory:** `dist`
   - اضغط **Deploy site**

بعد الربط، كل `git push` إلى `main` سيعيد النشر تلقائياً.
