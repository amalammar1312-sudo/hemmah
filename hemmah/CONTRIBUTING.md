# دليل العمل الجماعي

## هيكلة الملفات (كل عضو بمجلداته)
- `src/pages/<اسمك>/` صفحاتك
- `src/components/<اسمك>/` مكوناتك
- المشترك (`layout`, `ui`, `hooks`, `services`) لا يُعدَّل إلا بالاتفاق مع الفريق.

## إضافة صفحاتك
افتح `src/routes.jsx` وأضف سطراً لكل صفحة. القائمة العلوية والفوتر بتتحدث تلقائياً.

## خطوات Git
1. مسؤول المشروع ينشئ مستودعاً على GitHub ويضيف الباقين من Settings > Collaborators.
2. كل عضو: `git clone <الرابط>` ثم `git checkout -b feature/<اسمك>-pages`
3. اشتغل، ثم: `git add .` و `git commit -m "feat: add <الصفحة>"` و `git push -u origin feature/<اسمك>-pages`
4. افتح Pull Request على GitHub، يراجعه عضو آخر ثم يدمجه في `main`.
5. قبل ما تبدأ كل مرة: `git checkout main && git pull`
6. أي تعارض (غالباً في `routes.jsx`) احتفظ بالسطرين معاً.
