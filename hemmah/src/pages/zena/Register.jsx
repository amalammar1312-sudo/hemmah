import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Loader from '../../components/ui/Loader.jsx';
import useFetch from '../../hooks/useFetch.js';
import { getPlans, saveDoc } from '../../services/api.js';

const levels = ['مبتدئ', 'متوسط', 'متقدم'];
const positions = ['حارس مرمى', 'دفاع', 'وسط', 'هجوم'];

const Title = ({ children }) => (
  <h3 className="mb-3.5 mt-5 border-b border-slate-200 pb-2 font-bold first:mt-0">{children}</h3>
);
const Row = ({ children }) => <div className="grid gap-x-3.5 sm:grid-cols-2">{children}</div>;
const Field = ({ label, required, children }) => (
  <div className="mb-3.5 flex-1">
    <label className="mb-1 block text-xs font-bold">{label} {required && <i className="not-italic text-red-600">*</i>}</label>
    {children}
  </div>
);

function PlanPicker({ plans, audience, value, onChange }) {
  return (
    <div className="mb-4 grid gap-2.5 sm:grid-cols-3">
      {[...plans].reverse().map((p) => (
        <label key={p.id} className={`relative flex cursor-pointer flex-col gap-0.5 rounded-lg border p-2.5 text-xs ${value === p.id ? 'border-2 border-brand bg-brand-soft' : 'border-slate-200'}`}>
          <input type="radio" name="plan" className="absolute start-2 top-2.5 text-brand" checked={value === p.id} onChange={() => onChange(p.id)} />
          <b className="ps-6 text-sm">{p.title}</b>
          <span>{p.prices[audience]} ₪ / {p.unit}</span>
          <small className="text-slate-500">{p.pickerDesc[audience]}</small>
        </label>
      ))}
    </div>
  );
}

function Segmented({ options, value, onChange }) {
  return (
    <div className="grid gap-2.5" style={{ gridTemplateColumns: `repeat(${options.length}, 1fr)` }}>
      {options.map((o) => (
        <button type="button" key={o} onClick={() => onChange(o)}
          className={`rounded-md border px-1.5 py-3 text-sm ${value === o ? 'border-brand bg-brand-soft' : 'border-slate-200 bg-white'}`}>{o}</button>
      ))}
    </div>
  );
}

export default function Register() {
  const [params] = useSearchParams();
  const { data: plans, loading, error } = useFetch(getPlans);
  const [tab, setTab] = useState('kids');
  const [plan, setPlan] = useState(params.get('plan') || 'monthly');
  const [status, setStatus] = useState(null); // null | sending | done | error
  const [kids, setKids] = useState({ childName: '', birthDate: '', age: '', gender: '', level: '', parentName: '', phone: '', email: '', notes: '' });
  const [adult, setAdult] = useState({ fullName: '', age: '', phone: '', email: '', position: 'وسط', level: 'متوسط', notes: '' });

  const setK = (k) => (e) => setKids({ ...kids, [k]: e.target.value });
  const setA = (k) => (e) => setAdult({ ...adult, [k]: e.target.value });
  const picker = loading || error
    ? <Loader error={error} />
    : <PlanPicker plans={plans} audience={tab} value={plan} onChange={setPlan} />;

  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const chosen = plans.find((p) => p.id === plan);
      await saveDoc('registrations', { type: tab, plan, price: chosen?.prices[tab] ?? null, ...(tab === 'kids' ? kids : adult) });
      setStatus('done');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  const tabClass = (on) => `flex items-center gap-3 rounded-xl border bg-white p-3 text-start ${on ? 'border-2 border-brand bg-brand-soft' : 'border-slate-200'}`;
  const iconClass = (on) => `grid h-9 w-9 place-items-center rounded-lg ${on ? 'bg-brand text-white' : 'bg-brand-soft text-navy-800'}`;

  return (
    <div className="bg-slate-50">
      <section className="flex flex-wrap items-center justify-center gap-10 border-b border-slate-200 bg-white px-6 py-9">
        <div className="max-w-md">
          <span className="chip">👤 بوابة التسجيل الموحدة</span>
          <h1 className="my-2 text-4xl font-extrabold">انضم إلى عائلة همة الرياضية</h1>
          <p className="text-sm text-slate-500">اختر فئة التسجيل المناسبة (الأطفال أو الكبار) وأكمل بياناتك لبدء التدريب أو المشاركة في فرق المركز.</p>
        </div>
        <div className="h-52 w-full max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-green-600">
          <img src="/images/hero-kids.svg" alt="" className="h-full w-full object-cover" onError={(e) => (e.target.style.display = 'none')} />
        </div>
      </section>

      <section className="mx-auto max-w-md px-4 pb-6 pt-9">
        <div className="mb-4 grid grid-cols-2 gap-4">
          <button className={tabClass(tab === 'kids')} onClick={() => setTab('kids')}>
            <span className={iconClass(tab === 'kids')}>☺</span>
            <span><b className="block">تسجيل الأطفال</b><small className="text-[11px] text-slate-500">من 5 إلى 16 سنة – بموافقة ولي الأمر</small></span>
          </button>
          <button className={tabClass(tab === 'adults')} onClick={() => setTab('adults')}>
            <span className={iconClass(tab === 'adults')}>🏃</span>
            <span><b className="block">تسجيل الكبار</b><small className="text-[11px] text-slate-500">17 سنة فأكثر – تدريب ومباريات فرق</small></span>
          </button>
        </div>

        <form className="rounded-2xl border border-slate-200 bg-white p-5" onSubmit={submit}>
          {tab === 'kids' ? (
            <>
              <Title>👤 بيانات الطفل</Title>
              <Field label="اسم الطفل الكامل" required>
                <input className="field" required placeholder="ادخل اسم الطفل الثلاثي" value={kids.childName} onChange={setK('childName')} />
              </Field>
              <Row>
                <Field label="تاريخ الميلاد" required><input className="field" required type="date" value={kids.birthDate} onChange={setK('birthDate')} /></Field>
                <Field label="العمر" required><input className="field" required type="number" min="5" max="16" placeholder="مثال: 10" value={kids.age} onChange={setK('age')} /></Field>
              </Row>
              <Row>
                <Field label="الجنس" required>
                  <select className="field" required value={kids.gender} onChange={setK('gender')}>
                    <option value="">اختر الجنس</option><option>ذكر</option><option>أنثى</option>
                  </select>
                </Field>
                <Field label="المستوى الرياضي" required>
                  <select className="field" required value={kids.level} onChange={setK('level')}>
                    <option value="">اختر المستوى</option>{levels.map((l) => <option key={l}>{l}</option>)}
                  </select>
                </Field>
              </Row>

              <Title>👨‍👩‍👧 بيانات ولي الأمر</Title>
              <Field label="اسم ولي الأمر" required>
                <input className="field" required placeholder="ادخل اسم ولي الأمر الكامل" value={kids.parentName} onChange={setK('parentName')} />
              </Field>
              <Row>
                <Field label="رقم الهاتف" required><input className="field" required dir="ltr" placeholder="05XXXXXXXX" value={kids.phone} onChange={setK('phone')} /></Field>
                <Field label="البريد الإلكتروني (اختياري)"><input className="field" type="email" dir="ltr" placeholder="parent@example.com" value={kids.email} onChange={setK('email')} /></Field>
              </Row>

              <Title>▭ اختيار العضوية <i className="not-italic text-red-600">*</i></Title>
              {picker}
              <Field label="ملاحظات إضافية (اختياري)">
                <textarea className="field" rows="4" placeholder="أي ملاحظات صحية أو تفضيلات تدريبية..." value={kids.notes} onChange={setK('notes')} />
              </Field>
            </>
          ) : (
            <>
              <Title>🪪 البيانات الشخصية</Title>
              <Field label="الاسم الكامل" required>
                <input className="field" required placeholder="أدخل اسمك الكامل" value={adult.fullName} onChange={setA('fullName')} />
              </Field>
              <Row>
                <Field label="العمر" required><input className="field" required type="number" min="17" placeholder="مثال: 25" value={adult.age} onChange={setA('age')} /></Field>
                <Field label="رقم الهاتف" required><input className="field" required dir="ltr" placeholder="05XXXXXXXX" value={adult.phone} onChange={setA('phone')} /></Field>
              </Row>
              <Field label="البريد الإلكتروني" required>
                <input className="field" required type="email" dir="ltr" placeholder="player@example.com" value={adult.email} onChange={setA('email')} />
              </Field>

              <Title>⚽ المعلومات الكروية</Title>
              <Field label="المركز المفضل في الملعب" required>
                <Segmented options={positions} value={adult.position} onChange={(v) => setAdult({ ...adult, position: v })} />
              </Field>
              <Field label="المستوى الرياضي" required>
                <Segmented options={levels} value={adult.level} onChange={(v) => setAdult({ ...adult, level: v })} />
              </Field>

              <Title>🏅 اختيار العضوية <i className="not-italic text-red-600">*</i></Title>
              {picker}
              <Field label="ملاحظات اختيارية">
                <textarea className="field" rows="2" placeholder="الأوقات المفضلة للتمرين أو أي استفسار..." value={adult.notes} onChange={setA('notes')} />
              </Field>
            </>
          )}

          <div className="mt-5 flex flex-row-reverse items-center justify-between">
            <button className="btn-primary" disabled={status === 'sending' || loading}>
              {status === 'sending' ? 'جارٍ الإرسال...' : '✓ إرسال طلب التسجيل'}
            </button>
            <small className="text-[11px] text-slate-500">{tab === 'kids' ? 'الحقول المشار إليها بـ * مطلوبة' : 'تسجيل تجريبي فوري بدون التزام مالي'}</small>
          </div>
          {status === 'done' && <p className="mt-3.5 rounded-lg bg-green-100 px-3.5 py-2.5 text-sm">تم استلام طلبك بنجاح، سنتواصل معك قريباً.</p>}
          {status === 'error' && <p className="mt-3.5 rounded-lg bg-red-100 px-3.5 py-2.5 text-sm">تعذّر إرسال الطلب، تأكد من إعدادات Firebase وحاول مرة أخرى.</p>}
        </form>
      </section>
    </div>
  );
}
