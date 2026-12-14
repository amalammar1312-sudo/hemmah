import { Link } from 'react-router-dom';
import SectionTitle from '../ui/SectionTitle.jsx';
import { services } from '../../data/mock.js';

export default function Services() {
  return (
    <section className="w-full bg-slate-50 py-14">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle center title="ابدأ رحلتك الرياضية" subtitle="كل ما تحتاجه في مكان واحد" />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {services.map((s) => (
            <Link
              key={s.id}
              to={s.to}
              className="group card lift flex flex-col items-center bg-white p-5 text-center shadow-sm transition focus:outline-none focus:ring-2 focus:ring-brand/50"
            >
              <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-brand-soft text-xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                {s.icon}
              </div>

              <h3 className="mb-1 font-bold text-slate-900 transition-colors group-hover:text-brand">
                {s.title}
              </h3>

              <p className="text-sm text-slate-500">{s.text}</p>

              <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-semibold text-brand">
                <span>انتقل للصفحة</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:-translate-x-1"
                >
                  ←
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}