import { Link, useLocation } from 'react-router-dom';
import { routes } from '../routes.jsx';

export default function ComingSoonPage() {
  const { pathname } = useLocation();
  const title = routes.find((r) => r.path === pathname)?.label;

  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-extrabold">{title || 'قريباً'}</h1>
      <p className="mt-3 text-sm text-slate-500">هذه الصفحة قيد التطوير وستكون متاحة قريباً.</p>
      <Link to="/" className="btn-primary mt-6">العودة للرئيسية</Link>
    </section>
  );
}
