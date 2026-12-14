# همة | Hemmah Football Centre

مشروع React من ثلاث صفحات: الرئيسية، الكافتيريا، تواصل معنا.

## التقنيات
React 18 + Vite، Tailwind CSS، React Router، Custom Hooks، Firebase (Authentication + Firestore) مع بيانات محلية احتياطية، Git/GitHub.

## التشغيل
```bash
npm install
cp .env.example .env   # املأ قيم Firebase (التفاصيل في قسم إعداد Firebase أدناه)
npm run dev
```

## البناء
```bash
npm run build
```

## هيكلة المشروع
- `src/components` مكونات مقسمة حسب الصفحة (layout, home, cafeteria, ui)
- `src/hooks` الـ Custom Hooks: `useFetch`, `useCart`, `useForm`
- `src/services/api.js` طبقة الاتصال بالـ API (كل الطلبات هنا)
- `src/data/mock.js` البيانات المحلية
- `src/pages` الصفحات، و`src/routes.jsx` سجل الصفحات (راجع CONTRIBUTING.md للعمل الجماعي)

## رفع المشروع على GitHub
```bash
git remote add origin <رابط المستودع>
git push -u origin main
```

## إعداد Firebase
1. من [console.firebase.google.com](https://console.firebase.google.com) أنشئ مشروعاً، ثم أضف تطبيق ويب (Web app) وانسخ إعداداته.
2. انسخ `.env.example` إلى `.env` واملأ قيم `VITE_FIREBASE_*`.
3. من Authentication فعّل طريقة **Email/Password**.
4. من Firestore Database أنشئ قاعدة بيانات (Production mode)، ثم الصق محتوى `firestore.rules` في تبويب Rules ثم Publish.
5. المجموعات: `menu` و`matches` (للقراءة، أضف المستندات يدوياً من الكونسول) و`messages` و`orders` (تُكتب من الموقع).
   إذا كانت `menu` أو `matches` فارغة يستخدم الموقع البيانات المحلية من `src/data/mock.js`.
6. أضف نطاق النشر (مثل localhost و Vercel) من Authentication > Settings > Authorized domains.

## تسجيل الدخول
- الصفحات: `/login` و`/signup`، والحالة العامة في `context/AuthContext.jsx` مع الـ hook `useAuth` (يعتمد على `onAuthStateChanged`).
- الصفحات المحمية: أضف `protected: true` للمسار في `routes.jsx` (حالياً `/fields`)، وتأكيد طلب الكافتيريا يتطلب تسجيل دخول.
- كل الاتصال بـ Firebase في `services/firebase.js` و`services/api.js` و`context/AuthContext.jsx`.


## خريطة الصفحات ومن المسؤول عنها
| المسار | الصفحة | المجلد |
|---|---|---|
| `/` `/cafeteria` `/contact` `/login` `/signup` | الرئيسية، الكافتيريا، تواصل معنا، الدخول | `src/pages/` |
| `/fields` `/achievements` `/about` | حجز الملاعب، الإنجازات والمباريات، من نحن (roua) | `src/pages/roua/` |
| `/register` `/pricing` `/store` | التسجيل، العضويات والأسعار، المتجر (zena) | `src/pages/zena/` |

## ملاحظات الدمج
- صفحات roua تستخدم أسماء ألوان خاصة (`primary`, `secondary`, `surface`...) وأنصاف أقطار بأسماء `rounded-h*`، وكلها معرفة في `tailwind.config.js`.
- صفحات zena صارت بـ Tailwind مثل باقي المشروع (مع كلاسات مشتركة في `index.css`: `btn-outline`, `btn-dark`, `chip`).
- خطط العضويات بملف واحد `src/data/plans.js` (مجموعة `plans`) وتُقرأ من صفحة العضويات وصفحة التسجيل وجدول المقارنة. سعر الأطفال والكبار داخل كل خطة.
- حجز الملاعب يحفظ الحجوزات في `localStorage` حالياً (`services/bookingsApi.js`).
- مجموعات Firestore: `menu`, `matches`, `messages`, `orders` (الكافتيريا)، `registrations` (التسجيل)، `storeOrders` (المتجر). القواعد في `firestore.rules`.
- ملف `.env` غير مرفوع: انسخ `.env.example` إلى `.env` واملأ القيم.

## ربط Firebase والبيانات
- الصفحات كلها تقرأ وتكتب من Firestore، وإذا كانت المجموعة فاضية أو Firebase غير مضبوط تستخدم البيانات المحلية.
- **قراءة:** `menu`, `matches`, `fields`, `trophies`, `upcomingMatches`, `results`, `products`, `plans`
- **كتابة:** `messages` (تواصل معنا)، `orders` (الكافتيريا)، `registrations` (التسجيل)، `storeOrders` (المتجر)، `bookings` + `bookedSlots` (حجز الملاعب، يتطلب تسجيل دخول)
- **أول مرة:** انشر `firestore.rules` من Firebase Console، ثم (اختياري) شغّل `npm run seed` لرفع البيانات الأولية (يحتاج `serviceAccountKey.json`).
- العملة بالشيكل (₪) بكل الصفحات. بيانات التواصل بالفوتر وهمية، عدّلوها من `src/data/mock.js`.
