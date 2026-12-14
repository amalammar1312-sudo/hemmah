import SectionTitle from '../ui/SectionTitle.jsx';
import Loader from '../ui/Loader.jsx';
import useFetch from '../../hooks/useFetch.js';
import { getMatches } from '../../services/api.js';
import { achievements } from '../../data/mock.js';
const achievementsImg = '/images/achievements.png';
import { Link } from 'react-router-dom';

function getStatusBadgeClass(status = '') {
  if (status.includes('متاح')) {
    return 'bg-emerald-100 text-emerald-700';
  }
  if (status.includes('قريب')) {
    return 'bg-sky-100 text-sky-700';
  }
  return 'bg-amber-100 text-amber-800';
}

export default function Matches() {
  const { data, loading, error } = useFetch(getMatches);

  return (
    <section className="w-full bg-slate-50 py-14">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 lg:grid-cols-2">
        {/* العمود الأول: يظهر على اليمين في RTL */}
        <div className="flex flex-col">
          <SectionTitle title="إنجازات نفخر بها" subtitle="نتائج تعكس جهد لاعبينا" />

          <div className="my-4 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
            <img
              src={achievementsImg}
              alt="إنجازات مركز همة"
              className="h-56 w-full object-cover object-center"
            />
          </div>

          <div className="space-y-3">
            {achievements.map((a) => (
              <div key={a.id} className="card border-r-4 border-r-brand bg-white p-4">
                <h3 className="font-bold">{a.title}</h3>
                <p className="text-sm text-slate-500">{a.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-auto flex items-center justify-end border-t border-slate-200/80 pt-4">
            <Link
              to="/achievements"
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-semibold text-brand transition hover:bg-brand-soft"
            >
              <span>عرض الكل</span>
              <span aria-hidden="true">←</span>
            </Link>
          </div>
        </div>

        {/* العمود الثاني: يظهر على اليسار في RTL */}
        <div className="flex flex-col">
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <SectionTitle title="المباريات القادمة" subtitle="مواعيد مباريات فرق المركز" />
            <Link
              to="/matches"
              className="shrink-0 text-sm font-semibold text-slate-500 transition hover:text-brand"
            >
              جدول المباريات
            </Link>
          </div>

          {loading || error ? (
            <Loader error={error} />
          ) : (
            <ul className="space-y-3.5">
              {data.map((m) => (
                <li
                  key={m.id}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-sm transition hover:border-brand/40"
                >
                  <div className="space-y-1 text-right">
                    {(m.league || m.venue || m.tag) && (
                      <p className="text-xs font-medium text-brand">
                        {[m.league || m.tag, m.venue].filter(Boolean).join(' — ')}
                      </p>
                    )}

                    <p className="text-base font-extrabold text-slate-900">
                      {m.teams}
                    </p>

                    <p className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span>{m.fullDate || `${m.day} ${m.month}`}</span>
                      {m.time && (
                        <>
                          <span aria-hidden="true">•</span>
                          <span dir="ltr">{m.time}</span>
                        </>
                      )}
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-3.5 py-1 text-xs font-semibold ${getStatusBadgeClass(
                      m.status || m.tag
                    )}`}
                  >
                    {m.status || m.tag}
                  </span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-auto flex items-center justify-end border-t border-slate-200/80 pt-4">
            <Link
              to="/matches"
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-semibold text-brand transition hover:bg-brand-soft"
            >
              <span>عرض المباريات القادمة</span>
              <span aria-hidden="true">←</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}