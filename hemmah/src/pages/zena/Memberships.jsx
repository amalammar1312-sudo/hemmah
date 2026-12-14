import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Loader from '../../components/ui/Loader.jsx';
import useFetch from '../../hooks/useFetch.js';
import { getPlans } from '../../services/api.js';

const wrap = 'mx-auto max-w-6xl px-5 py-8';
const badgeTone = { dark: 'bg-navy-800 text-white', green: 'bg-green-100', yellow: 'bg-yellow-100' };

const offers = [
  { icon: '👥', badge: 'خصم 15% (نموذج)', tone: 'dark', title: 'عرض العائلة', text: 'خصم خاص عند تسجيل أكثر من فرد من العائلة في برامج التدريب (الأطفال والكبار).', valid: 'الصلاحية: طوال الموسم (نموذج)', cta: 'استفد من العرض' },
  { icon: '📅', badge: 'خصم 10% (نموذج)', tone: 'dark', title: 'عرض التسجيل المبكر', text: 'ميزة حصرية للمسجلين في الأسبوع الأول للانضمام مع أولوية اختيار الأوقات.', valid: 'الصلاحية: قبل بداية الشهر بـ 7 أيام (نموذج)', cta: 'سجّل مبكراً' },
  { icon: '🔄', badge: 'حصة إضافية (نموذج)', tone: 'green', title: 'عرض التجديد', text: 'حصة تدريبية إضافية أو تصميم تقديري عند تجديد اشتراكك الشهري قبل انتهائه.', valid: 'الصلاحية: للأعضاء الحاليين (نموذج)', cta: 'جدّد اشتراكك' },
  { icon: '⚡', badge: 'باقة 3 أشهر (نموذج)', tone: 'yellow', title: 'عرض لفترة محدودة', text: 'باقة ترويجية مؤقتة تشمل الاشتراك الشهري مع ميزة إضافية بسعر مخفض.', valid: 'الصلاحية: حتى نهاية الشهر (نموذج)', cta: 'احصل على العرض' },
];

const faqs = [
  ['ما الفرق بين الاشتراك الأسبوعي والشهري؟', 'الاشتراك الأسبوعي يمنحك مرونة أسبوعية بحصتين تدريبيتين، بينما يوفّر الاشتراك الشهري 8 حصص متكاملة مع طقم تدريب وأولوية المشاركة في مباريات الدوري وتقرير أداء شهري.'],
  ['هل يمكن تجديد الاشتراك؟', 'نعم، يمكنك تجديد اشتراكك قبل انتهائه والاستفادة من عرض التجديد.'],
  ['هل يمكن التسجيل لأكثر من فرد من العائلة؟', 'نعم، ويمكنك الاستفادة من عرض العائلة عند تسجيل أكثر من فرد.'],
  ['هل المشاركة لمرة واحدة تتطلب اشتراكاً؟', 'لا، المشاركة لمرة واحدة لا تتطلب أي اشتراك مسبق.'],
  ['كيف يمكن اختيار الباقة المناسبة؟', 'اختر حسب هدفك: التجربة (مشاركة واحدة)، المرونة (أسبوعي)، أو التطور المستمر (شهري).'],
];

export default function Memberships() {
  const nav = useNavigate();
  const [open, setOpen] = useState(0);
  const { data: plans, loading, error } = useFetch(getPlans);
  const go = (plan) => nav(`/register?plan=${plan}`);
  const th = 'bg-brand-soft p-3.5 text-start font-bold';

  return (
    <div className="bg-slate-50">
      <section className="border-b border-slate-200 bg-white px-5 pb-8 pt-9 text-center">
        <span className="chip">خطط التدريب والانضمام</span>
        <h1 className="mb-1.5 mt-2.5 text-3xl font-extrabold">اختر عضويتك... وابدأ رحلتك مع همة</h1>
        <p className="text-sm text-slate-500">باقات تدريبية مرنة تناسب الأطفال والكبار لتطوير المهارات والمشاركة في فرق المركز.</p>
      </section>

      {loading || error ? <Loader error={error} /> : (
        <>
          <section className={`${wrap} grid items-center gap-5 md:grid-cols-3`}>
            {plans.map((p) => (
              <article key={p.id} className={`relative rounded-xl border bg-white p-6 ${p.featured ? 'border-2 border-brand py-8 shadow-lg' : 'border-slate-200'}`}>
                {p.featured && <span className="absolute -top-3 start-5 rounded-full bg-brand px-3 text-xs text-white">الأكثر طلباً</span>}
                <h2 className="text-2xl font-bold">{p.title}</h2>
                <p className="text-sm text-slate-500">{p.desc}</p>
                <div className="my-3 text-navy-800">
                  <b className="text-3xl">{p.prices.kids}</b> <span className="text-sm text-slate-500">₪ / {p.unit} (أطفال)</span>
                  <small className="block text-xs text-slate-500">الكبار: {p.prices.adults} ₪ / {p.unit}</small>
                </div>
                <ul className="mb-3 space-y-2 border-t border-slate-200 py-3 text-sm">{p.features.map((f) => <li key={f}>⊙ {f}</li>)}</ul>
                <button className={`${p.featured ? 'btn-primary' : 'btn-outline'} w-full`} onClick={() => go(p.id)}>{p.cta}</button>
              </article>
            ))}
          </section>

          <section className={wrap}>
            <span className="chip mx-auto block w-max">🏷 باقات وعروض موسمية (نماذج قابلة للتعديل)</span>
            <h2 className="mt-1 text-center text-2xl font-extrabold">عروض همة المميزة</h2>
            <p className="text-center text-sm text-slate-500">استفد من مزايا التسجيل المبكر والعائلي وتجديد الاشتراكات ضمن باقات مرنة.</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {offers.map((o) => (
                <article key={o.title} className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex items-center justify-between">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-soft">{o.icon}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-[10px] ${badgeTone[o.tone]}`}>{o.badge}</span>
                  </div>
                  <h3 className="font-bold">{o.title}</h3>
                  <p className="flex-1 text-xs text-slate-500">{o.text}</p>
                  <small className="border-t border-slate-200 pt-1.5 text-[11px]">{o.valid}</small>
                  <button className="btn-primary w-full !py-1.5 text-xs" onClick={() => go('monthly')}>{o.cta}</button>
                </article>
              ))}
            </div>
          </section>

          <section className={wrap}>
            <h2 className="text-2xl font-extrabold">مقارنة العضويات</h2>
            <p className="text-sm text-slate-500">جدول توضيحي لمساعدتك على اختيار الباقة الأنسب لأهدافك (الأسعار والمزايا نماذج قابلة للتعديل).</p>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full text-sm">
                <thead><tr><th className={th}>الباقة</th><th className={th}>مدة الاشتراك</th><th className={th}>عدد الحصص التدريبية</th><th className={th}>المزايا المشمولة</th><th className={th}>الفئة المؤهلة</th><th className={th}>السعر (نموذج)</th></tr></thead>
                <tbody>
                  {[...plans].reverse().map((p) => (
                    <tr key={p.id} className={p.featured ? 'bg-brand-soft/50' : ''}>
                      <td className="border-t border-slate-200 p-4">{p.title}{p.featured && ' (الموصى به)'}</td>
                      <td className="border-t border-slate-200 p-4">{p.duration}</td>
                      <td className="border-t border-slate-200 p-4">{p.sessions}</td>
                      <td className="border-t border-slate-200 p-4">{p.benefits}</td>
                      <td className="border-t border-slate-200 p-4">{p.audience}</td>
                      <td className="border-t border-slate-200 p-4">{p.prices.kids} ₪ أطفال / {p.prices.adults} ₪ كبار</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      <section className={`${wrap} max-w-3xl`}>
        <h2 className="text-center text-2xl font-extrabold">الأسئلة الشائعة حول العضويات</h2>
        <p className="text-center text-sm text-slate-500">إجابات سريعة على أكثر الاستفسارات شيوعاً.</p>
        <div className="mt-3.5 flex flex-col gap-2.5">
          {faqs.map(([q, a], i) => (
            <div key={q} className="overflow-hidden rounded-lg border border-slate-200 bg-white">
              <button className="flex w-full justify-between p-4 text-start text-sm font-bold" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                <span>{q}</span><span>{open === i ? '˄' : '˅'}</span>
              </button>
              {open === i && <p className="px-4 pb-4 text-sm text-slate-500">{a}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className={wrap}>
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-xl border border-slate-200 bg-brand-soft p-6">
          <div>
            <h3 className="font-bold">🏟 تريد حجز ملعب؟</h3>
            <p className="max-w-2xl text-xs text-slate-500">حجز الملاعب خدمة مستقلة تماماً عن عضويات التدريب ولا تشملها الاشتراكات التدريبية ما لم يُنص على ذلك صراحة. يمكنك اختيار الملعب والوقت المناسب لفريقك مباشرة.</p>
          </div>
          <button className="btn-dark" onClick={() => nav('/fields')}>احجز ملعبك الآن</button>
        </div>
      </section>
    </div>
  );
}
