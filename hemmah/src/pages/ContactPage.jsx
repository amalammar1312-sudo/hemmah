import useForm from '../hooks/useForm.js';
import { sendMessage } from '../services/api.js';
import { contactInfo } from '../data/mock.js';

const validate = (v) => {
  const e = {};
  if (!v.name.trim()) e.name = 'الاسم مطلوب';
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'البريد الإلكتروني غير صحيح';
  if (!v.subject.trim()) e.subject = 'الموضوع مطلوب';
  if (v.message.trim().length < 10) e.message = 'الرسالة قصيرة، اكتب 10 أحرف على الأقل';
  return e;
};

function Field({ label, error, children }) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <div className="mt-1 font-normal">{children}</div>
      {error && <span className="text-xs text-red-600">{error}</span>}
    </label>
  );
}

export default function ContactPage() {
  const { values, errors, status, handleChange, handleSubmit } = useForm({
    initialValues: { name: '', email: '', subject: '', message: '' },
    validate,
    onSubmit: sendMessage,
  });
  const info = [
    ['📞', 'رقم الهاتف', contactInfo.phone],
    ['✉️', 'البريد الإلكتروني', contactInfo.email],
    ['📍', 'العنوان', contactInfo.address],
    ['🕒', 'ساعات العمل', contactInfo.hours],
  ];

  return (
    <>
      <section className="py-12 text-center">
        <h1 className="text-3xl font-extrabold">نحن هنا لمساعدتك</h1>
        <p className="mt-2 text-sm text-slate-500">لأي استفسار أو اقتراح، تواصل معنا وبنرد عليك بأسرع وقت.</p>
      </section>
      <div className="mx-auto grid max-w-6xl gap-6 px-4 pb-14 md:grid-cols-[320px_1fr]">
        <div className="space-y-4">
          <div className="card p-5">
            <h2 className="mb-3 font-extrabold">معلومات التواصل</h2>
            <ul className="space-y-3 text-sm">
              {info.map(([icon, label, value]) => (
                <li key={label} className="flex gap-3"><span>{icon}</span><span><b className="block text-xs text-slate-500">{label}</b>{value}</span></li>
              ))}
            </ul>
          </div>
          <div className="grid h-36 place-items-center rounded-lg border border-brand/30 bg-brand-soft text-sm text-brand">موقع المركز على الخريطة</div>
        </div>
        <form onSubmit={handleSubmit} noValidate className="card space-y-4 p-5">
          <h2 className="font-extrabold">أرسل لنا رسالة</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="الاسم الكامل" error={errors.name}><input className="field" name="name" value={values.name} onChange={handleChange} /></Field>
            <Field label="البريد الإلكتروني" error={errors.email}><input className="field" dir="ltr" name="email" value={values.email} onChange={handleChange} /></Field>
          </div>
          <Field label="الموضوع" error={errors.subject}><input className="field" name="subject" value={values.subject} onChange={handleChange} /></Field>
          <Field label="الرسالة" error={errors.message}><textarea className="field min-h-32" name="message" value={values.message} onChange={handleChange} /></Field>
          <button className="btn-primary" disabled={status === 'sending'}>{status === 'sending' ? 'جاري الإرسال...' : 'إرسال الرسالة'}</button>
          {status === 'success' && <p className="text-sm text-green-700">وصلتنا رسالتك، شكراً لتواصلك.</p>}
          {status === 'error' && <p className="text-sm text-red-600">تعذر الإرسال، جرّب مرة ثانية.</p>}
        </form>
      </div>
    </>
  );
}
