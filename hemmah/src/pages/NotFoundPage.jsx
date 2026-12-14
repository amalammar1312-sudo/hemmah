import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-6xl font-extrabold text-brand">404</p>
      <h1 className="mt-3 text-2xl font-extrabold">الصفحة غير موجودة</h1>
      <p className="mt-2 text-sm text-slate-500">الرابط الذي فتحته غير صحيح أو تم نقله.</p>
      <Link to="/" className="btn-primary mt-6">العودة للرئيسية</Link>
    </section>
  );
}
