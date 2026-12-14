import { Link } from 'react-router-dom';

export default function CallToAction() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-navy-800 p-8 text-white">
        <div>
          <h2 className="text-xl font-extrabold">هل أنت مستعد لخوض التحدي القادم؟</h2>
          <p className="text-sm text-white/70">انضم لعائلة همة وابدأ رحلتك اليوم.</p>
        </div>
        <div className="flex gap-3">
          <Link to="/contact" className="btn-primary">سجّل الآن</Link>
          <Link to="/contact" className="btn-light">تواصل معنا</Link>
        </div>
      </div>
    </section>
  );
}
