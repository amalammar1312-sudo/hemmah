import { useMemo, useState } from 'react';
import Loader from '../components/ui/Loader.jsx';
import MenuCard from '../components/cafeteria/MenuCard.jsx';
import CartDrawer from '../components/cafeteria/CartDrawer.jsx';
import useFetch from '../hooks/useFetch.js';
import useCart from '../hooks/useCart.js';
import { getMenu } from '../services/api.js';
import { menuCategories } from '../data/mock.js';

export default function CafeteriaPage() {
  const { data, loading, error } = useFetch(getMenu);
  const [category, setCategory] = useState('الكل');
  const cart = useCart();
  const visible = useMemo(() => (category === 'الكل' ? data : data.filter((i) => i.category === category)), [data, category]);

  return (
    <>
      <section
        className="bg-navy-900 bg-cover bg-center text-white"
        style={{ backgroundImage: "linear-gradient(rgba(15,27,61,.75),rgba(15,27,61,.9)), url('/images/cafe.jpg')" }}
      >
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h1 className="text-3xl font-extrabold">استمتع بوقتك... وخلي الباقي علينا</h1>
          <p className="mt-2 max-w-lg text-sm text-white/75">وجبات صحية وسندويشات ومشروبات منعشة مجهزة خصيصاً للاعبين وعائلاتهم داخل المركز.</p>
        </div>
      </section>
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-1">
        <div>
          <div className="mb-5 flex flex-wrap gap-2">
            {menuCategories.map((c) => (
              <button key={c} onClick={() => setCategory(c)}
                className={`rounded-full px-4 py-1 text-xs font-bold ${c === category ? 'bg-brand text-white' : 'bg-brand-soft text-navy-800'}`}>{c}</button>
            ))}
          </div>
          {loading || error ? <Loader error={error} /> : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((item) => <MenuCard key={item.id} item={item} onAdd={cart.add} />)}
            </div>
          )}
        </div>
        <CartDrawer cart={cart} />
      </div>
    </>
  );
}
