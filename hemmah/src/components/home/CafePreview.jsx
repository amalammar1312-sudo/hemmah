import { Link } from 'react-router-dom';
import useFetch from '../../hooks/useFetch.js';
import { getMenu } from '../../services/api.js';

export default function CafePreview() {
  const { data } = useFetch(getMenu);
  return (
    <section className="bg-brand-soft">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-extrabold">استمتع بوقتك... وخلي الباقي علينا</h2>
          <Link to="/cafeteria" className="btn-primary">شاهد قائمة الكافتيريا</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {data.slice(0, 3).map((i) => (
            <article key={i.id} className="group card lift overflow-hidden">
              <div className="overflow-hidden"><img src={i.image} alt={i.name} loading="lazy" className="zoom-img h-40 w-full bg-navy-700 object-cover" /></div>
              <div className="p-3"><h3 className="text-sm font-bold">{i.name}</h3><p className="text-xs text-slate-500">{i.desc}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
