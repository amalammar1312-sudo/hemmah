import { useState } from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../../hooks/useAuth.js';
import useForm from '../../hooks/useForm.js';
import { sendOrder } from '../../services/api.js';
import { buildOrderMessage } from '../../utils/whatsapp.js';

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '970599000000';

const validate = (v) => (v.name.trim() ? {} : { name: 'الاسم مطلوب' });

export default function CartDrawer({ cart }) {
  const [open, setOpen] = useState(false);
  const { items, change, clear, total, count } = cart;
  const { user } = useAuth();

  const { values, errors, status, handleChange, handleSubmit } = useForm({
    initialValues: { name: user?.name || '', note: '' },
    validate: (v) => (items.length ? validate(v) : { cart: 'السلة فاضية' }),
    onSubmit: async (v) => {
      // نفتح واتساب أولاً حتى لا يحجبه المتصفح، ثم نحفظ الطلب في الـ API
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildOrderMessage(v, items, total))}`;
      window.open(url, '_blank', 'noopener');
      await sendOrder({ ...v, items, total, userId: user.id });
      clear();
    },
  });

  return (
    <>
      <button aria-label="فتح سلة الطلبات" onClick={() => setOpen(true)}
        className="fixed bottom-6 left-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-brand text-2xl text-white shadow-lg transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
        🛒
        {count > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-red-500 px-1 text-xs font-bold">{count}</span>}
      </button>

      {open && <div className="fixed inset-0 z-40 bg-black/40" onClick={() => setOpen(false)} aria-hidden="true" />}

      <aside aria-hidden={!open}
        className={`fixed left-0 top-0 z-50 flex h-full w-full max-w-sm flex-col bg-white shadow-xl transition-transform duration-300 ${open ? 'translate-x-0' : '-translate-x-full invisible'}`}>
        <div className="flex items-center justify-between border-b p-4">
          <h2 className="font-extrabold">سلة الطلبات</h2>
          <button aria-label="إغلاق" className="text-xl" onClick={() => setOpen(false)}>✕</button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? <p className="text-sm text-slate-500">لم تضف أي منتج بعد.</p> : (
            <ul className="space-y-3">
              {items.map((i) => (
                <li key={i.id} className="flex items-center justify-between text-sm">
                  <span>{i.name}<small className="block text-slate-500">{i.price * i.qty} شيكل</small></span>
                  <span className="flex items-center gap-2">
                    <button aria-label="إنقاص" className="h-7 w-7 rounded bg-brand-soft" onClick={() => change(i.id, -1)}>−</button>
                    <b>{i.qty}</b>
                    <button aria-label="زيادة" className="h-7 w-7 rounded bg-brand-soft" onClick={() => change(i.id, 1)}>+</button>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {!user ? (
          <div className="space-y-2 border-t p-4 text-sm">
            <p className="flex justify-between font-bold"><span>الإجمالي</span><span>{total} شيكل</span></p>
            <p className="text-slate-500">سجّل الدخول لتأكيد طلبك.</p>
            <Link to="/login" state={{ from: '/cafeteria' }} className="btn-primary w-full">تسجيل الدخول</Link>
          </div>
        ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-2 border-t p-4">
          <p className="flex justify-between text-sm font-bold"><span>الإجمالي</span><span>{total} شيكل</span></p>
          <input className="field" name="name" placeholder="الاسم" value={values.name} onChange={handleChange} />
          {errors.name && <p className="text-xs text-red-600">{errors.name}</p>}
          <input className="field" name="note" placeholder="ملاحظات (اختياري)" value={values.note} onChange={handleChange} />
          {errors.cart && <p className="text-xs text-red-600">{errors.cart}</p>}
          <button className="btn-primary w-full" disabled={status === 'sending'}>تأكيد الطلب عبر واتساب</button>
          {status === 'success' && <p className="text-xs text-green-700">تم فتح واتساب، أرسل الرسالة لتأكيد الطلب.</p>}
          {status === 'error' && <p className="text-xs text-red-600">صار خطأ، جرّب مرة ثانية.</p>}
        </form>
        )}
      </aside>
    </>
  );
}
