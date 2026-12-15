# صفحة حجز الملاعب

- الملف: `src/pages/roua/FieldBooking.jsx`، المسار `/fields` (محمية: تحتاج تسجيل دخول)
- الملاعب: `useFetch(getFields)` ← Firestore مجموعة `fields` (أو `public/data/fields.json`)
- الحالة والتحقق: `src/hooks/useBooking.js`
- الكتابة: `src/services/bookingsApi.js`

## useBooking
- state: `form` و`errors` و`status` (idle, submitting, success, error)
- `validate`: الملعب، التاريخ (مو قديم)، الوقت والمدة (حتى 12 ص)، عدد اللاعبين (6 إلى 24)، الاسم، الهاتف
- `total = سعر الساعة × المدة`

## الحجز بـ Firestore (`createBooking`)
1. نتأكد من وجود مستخدم مسجل دخول
2. نحسب الخانات: كل نصف ساعة خانة، ومعرفها `الملعب_التاريخ_الرقم`
3. `writeBatch`: نكتب مستند بـ `bookings` وخانات بـ `bookedSlots` بعملية وحدة
4. إذا الخانة محجوزة، القواعد بتمنع الإنشاء ويفشل الـ batch كله فنعرض "الموعد محجوز"
