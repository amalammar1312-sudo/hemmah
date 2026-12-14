import { useState } from 'react';
import Loader from '../../components/ui/Loader.jsx';
import useFetch from '../../hooks/useFetch.js';
import { getProducts, saveDoc } from '../../services/api.js';
import { categories } from '../../data/products.js';

export default function Store() {
  const { data: products, loading, error } = useFetch(getProducts);
  const [cat, setCat] = useState('الكل');
  const [cart, setCart] = useState([]); // [{id, qty}]
  const [expanded, setExpanded] = useState(null);
  const [status, setStatus] = useState(null);

  const list = cat === 'الكل' ? products : products.filter((p) => p.category === cat);
  const add = (id) => setCart((c) => (c.find((i) => i.id === id) ? c.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)) : [...c, { id, qty: 1 }]));
  const change = (id, d) => setCart((c) => c.map((i) => (i.id === id ? { ...i, qty: i.qty + d } : i)).filter((i) => i.qty > 0));
  const remove = (id) => setCart((c) => c.filter((i) => i.id !== id));
  const items = cart.map((i) => ({ ...i, p: products.find((p) => p.id === i.id) })).filter((i) => i.p);
  const total = items.reduce((s, i) => s + i.p.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);

  const checkout = async () => {
    if (!cart.length) return;
    setStatus('sending');
    try {
      await saveDoc('storeOrders', { items: items.map((i) => ({ id: i.id, name: i.p.name, price: i.p.price, qty: i.qty })), total });
      setCart([]);
      setStatus('done');
    } catch (e) {
      console.error(e);
      setStatus('error');
    }
  };

  const qtyBtn = 'h-5 w-5 border border-slate-200 bg-white text-xs leading-none';

  return (
    <div className="bg-slate-50">
      <section className="flex flex-col items-start gap-3 bg-navy-800 bg-cover bg-center px-10 py-14 text-white"
        style={{ backgroundImage: "linear-gradient(rgba(21,41,79,.88),rgba(21,41,79,.88)), url('/images/store-bg.svg')" }}>
        <span className="chip-light">▣ HEMMAH STORE | المتجر الرسمي للمركز</span>
        <h1 className="text-4xl font-extrabold leading-tight">كل ما تحتاجه...<br />لتكون جاهزاً للملعب</h1>
        <p className="max-w-lg text-sm text-white/80">اكتشف مجموعتنا من الملابس والمستلزمات الرياضية المصممة لعشاق كرة القدم، متوفرة حصرياً في متجر مركز همة.</p>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-8">
        <div className="mb-5 flex flex-wrap gap-2.5">
          {categories.map((c) => (
            <button key={c} onClick={() => setCat(c)}
              className={`rounded-full border px-4 py-1.5 text-xs ${cat === c ? 'border-brand bg-brand text-white' : 'border-slate-200 bg-white'}`}>{c}</button>
          ))}
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-[1fr_270px]">
          <div className="grid gap-4 sm:grid-cols-2">
            {(loading || error) && <Loader error={error} />}
            {list.map((p) => (
              <article key={p.id} className="group card lift flex flex-col overflow-hidden">
                <div className="h-48 overflow-hidden bg-slate-200">
                  <img src={p.image} alt={p.name} loading="lazy" className="zoom-img h-full w-full object-cover" onError={(e) => (e.target.style.display = 'none')} />
                </div>
                <div className="flex-1 px-4 py-3">
                  <small className="text-[11px] text-brand">{p.category}</small>
                  <h3 className="font-bold">{p.name}</h3>
                  <p className="text-xs text-slate-500">{p.desc}</p>
                  <small className="text-[11px] text-slate-500">{p.meta}</small>
                  {expanded === p.id && <p className="mt-1.5 text-xs">منتج أصلي من متجر همة الرسمي. الاستلام من المركز مباشرة.</p>}
                </div>
                <div className="flex items-center justify-between border-t border-slate-200 px-4 py-2.5">
                  <b>{p.price} ₪</b>
                  <span className="flex gap-1.5">
                    <button className="btn-outline !px-3 !py-1.5 text-xs" onClick={() => setExpanded(expanded === p.id ? null : p.id)}>التفاصيل</button>
                    <button className="btn-primary !px-3 !py-1.5 text-xs" onClick={() => add(p.id)}>أضف للسلة</button>
                  </span>
                </div>
              </article>
            ))}
          </div>

          <aside className="card h-fit p-4 lg:sticky lg:top-20">
            <div className="mb-2.5 flex items-center justify-between border-b border-slate-200 pb-2">
              <h3 className="font-bold">🛒 سلة المشتريات</h3>
              <span className="rounded-full bg-brand px-2 text-[11px] text-white">{count}</span>
            </div>
            {items.length === 0 && <p className="py-2.5 text-xs text-slate-500">السلة فارغة، أضف منتجاً من المتجر.</p>}
            {items.map((i) => (
              <div key={i.id} className="mb-2 flex justify-between gap-2 rounded border border-slate-200 bg-slate-50 p-2 text-xs">
                <span>{i.p.name}<br />{i.p.price * i.qty} ₪</span>
                <div className="flex items-center gap-1">
                  <button className={qtyBtn} onClick={() => change(i.id, -1)} aria-label="إنقاص">-</button>
                  <span>{i.qty}</span>
                  <button className={qtyBtn} onClick={() => change(i.id, 1)} aria-label="زيادة">+</button>
                  <button className="px-1 text-red-600" onClick={() => remove(i.id)} aria-label="حذف">×</button>
                </div>
              </div>
            ))}
            <div className="mt-1.5 flex justify-between border-t border-slate-200 pt-2.5 text-xs text-slate-500"><span>المجموع الفرعي</span><span>{total} ₪</span></div>
            <div className="my-1.5 mb-3 flex items-center justify-between"><span>الإجمالي</span><b className="text-2xl text-brand">{total} ₪</b></div>
            <button className="btn-primary mt-2.5 w-full" onClick={checkout} disabled={!cart.length || status === 'sending'}>إتمام الطلب</button>
            <button className="btn-outline mt-2.5 w-full" onClick={() => setCat('الكل')}>متابعة التسوق</button>
            {status === 'done' && <p className="mt-3.5 rounded-lg bg-green-100 px-3.5 py-2.5 text-sm">تم إرسال طلبك بنجاح.</p>}
            {status === 'sending' && <p className="mt-3.5 text-sm text-slate-500">جاري الإرسال...</p>}
            {status === 'error' && <p className="mt-3.5 rounded-lg bg-red-100 px-3.5 py-2.5 text-sm">تعذّر إرسال الطلب، حاول مرة أخرى.</p>}
          </aside>
        </div>
      </section>
    </div>
  );
}
