# Firebase في صفحاتي

## المجموعات (Firestore)
| المجموعة | تستخدمها | الصلاحية |
|---|---|---|
| `fields` | حجز الملاعب | قراءة للجميع |
| `trophies` | الإنجازات | قراءة للجميع |
| `upcomingMatches` | الإنجازات | قراءة للجميع |
| `results` | الإنجازات | قراءة للجميع |
| `bookings` | حفظ الحجز | إنشاء لمستخدم مسجل، وقراءة حجوزاته فقط |
| `bookedSlots` | منع الحجز المكرر | قراءة للجميع، وإنشاء فقط (بدون تعديل) |

## حقول `bookings`
`fieldId` و`fieldName` و`date` و`time` و`timeLabel` و`duration` و`players` و`name` و`phone` و`total` و`userId` و`createdAt`

## حقول `bookedSlots`
`fieldId` و`date` و`unit` (رقم الخانة)، ومعرف المستند `fieldId_date_unit`

## القواعد (`firestore.rules`)
- `bookings`: `userId` لازم يساوي `request.auth.uid`، والاسم 3 أحرف على الأقل، و`total` أكبر من صفر، و`createdAt` بوقت السيرفر
- `bookedSlots`: إنشاء فقط، فمستند موجود ما بينكتب مرة ثانية

## الإعداد
الملف `.env` (ما بينرفع على جت هب) والأسماء بملف `.env.example`.
إذا الإعدادات ناقصة، الموقع بيشتغل على البيانات المحلية بدون تسجيل دخول.
