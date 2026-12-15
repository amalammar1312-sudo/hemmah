# صفحة الإنجازات والمباريات

- الملف: `src/pages/roua/AchievementsMatches.jsx`، المسار `/achievements`
- الغلاف: `src/components/roua/ImageHero.jsx`

## تدفق البيانات
`useFetch(getAchievements)` ← `getAchievements` بملف `services/api.js` ← Firestore:
- `trophies` (الكؤوس)
- `upcomingMatches` (المباريات القادمة)
- `results` (النتائج)

إذا Firebase غير مضبوط أو المجموعة فاضية، بنرجع لملف `public/data/achievements.json`.

## الكومبونانتس
`TrophyCard` و`UpcomingCard` و`ResultRow` و`SectionHeading`.
حالات العرض: تحميل، خطأ، بيانات.
الألوان من كائنات `statusTone` و`outcomes` (فوز، تعادل، خسارة).
