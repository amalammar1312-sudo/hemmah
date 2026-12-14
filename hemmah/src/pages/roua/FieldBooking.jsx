import { Link } from 'react-router-dom'
import useFetch from '../../hooks/useFetch'
import { getFields } from '../../services/api'
import useBooking, { today, TIMES, DURATIONS } from '../../hooks/useBooking'
import ImageHero from '../../components/roua/ImageHero'
import { images } from '../../data/rouaImages'

const wrap = 'max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8'
const CURRENCY = '₪'
const tone = { success: 'bg-success-container text-on-success-container', warning: 'bg-warning-container text-on-warning-container' }
const inputCls = (err) =>
  `w-full rounded-h border bg-surface-container-low px-gutter-md py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none ${err ? 'border-error' : 'border-outline-variant'}`

function Field({ id, label, error, children }) {
  return (
    <div className="flex flex-col gap-gutter-xs">
      <label htmlFor={id} className="font-label text-label-md text-secondary">{label} <span className="text-error">*</span></label>
      {children}
      {error && <span id={`${id}-error`} role="alert" className="font-body text-body-sm text-error">{error}</span>}
    </div>
  )
}

function Row({ label, value, id }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <dt className="text-on-surface-variant">{label}:</dt>
      <dd id={id} className="font-label text-label-md text-secondary text-left tabular-nums">{value || '—'}</dd>
    </div>
  )
}

function PitchCard({ f, selected, onSelect }) {
  return (
    <article onClick={() => onSelect(f.id)}
      className={`cursor-pointer bg-surface-container-low rounded-hlg overflow-hidden shadow-sm flex flex-col justify-between transition-colors ${selected ? 'border-2 border-primary' : 'border border-outline-variant hover:border-primary'}`}>
      <div>
        <div className="relative">
          <img src={f.img} alt={f.alt} className="w-full h-48 object-cover" />
          <span className={`absolute top-3 right-3 px-3 py-1 rounded-full font-label text-label-sm ${tone[f.statusTone]}`}>{f.status}</span>
        </div>
        <div className="p-gutter-lg flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-lg text-secondary">{f.name}</h3>
          <p className="font-body text-body-sm text-outline">{f.subtitle}</p>
          <ul className="font-body text-body-sm text-on-surface-variant flex flex-col gap-1 mt-1">
            {f.features.map((x) => (
              <li key={x} className="flex items-center gap-1.5"><span className="material-symbols-outlined text-primary text-base" aria-hidden="true">check</span> {x}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="px-gutter-lg py-gutter-md border-t border-outline-variant bg-surface flex items-center justify-between">
        <span className="font-title text-title-md text-secondary tabular-nums">{f.price} {CURRENCY} / ساعة</span>
        <button type="button" aria-pressed={selected}
          className={`px-gutter-md py-2 rounded-h font-label text-label-md ${selected ? 'bg-primary text-on-primary' : 'bg-surface-container-low border border-outline-variant text-secondary hover:bg-primary hover:text-on-primary transition-colors'}`}>
          {selected ? 'محدد حالياً' : 'اختر الملعب'}
        </button>
      </div>
    </article>
  )
}

export default function FieldBooking() {
  const { data, loading, error } = useFetch(getFields)
  const fields = data ?? []
  const { form, errors, status, message, confirmed, field, total, update, submit, reset } = useBooking(fields)
  const aria = (n) => ({ 'aria-invalid': !!errors[n], 'aria-describedby': errors[n] ? `${n}-error` : undefined })
  const done = status === 'success' && confirmed

  return (
    <>
      <title>حجز الملاعب | مركز هِمّة لكرة القدم — HEMMAH</title>
      <meta name="description" content="احجز ملعبك في مركز هِمّة: اختر الملعب والتاريخ والوقت والمدة وأكّد حجزك بسهولة." />

      <div>
        <ImageHero image={images.bookingHero} alt="ملاعب مركز هِمّة" icon="stadium" badge="ملاعب معتمدة ومجهزة بالكامل"
          title="ملعبك جاهز… احجز وقتك" text="اختر الملعب المناسب لحجم فريقك، حدد الموعد والمدة، واحصل على تأكيد فوري لحجزك." />

        {loading && <p role="status" className={`${wrap} py-section`}>جاري التحميل...</p>}
        {error && <p role="alert" className={`${wrap} py-section text-error`}>{error}</p>}

        {!loading && !error && (
          <section className={`${wrap} py-section`}>
            <div className="mb-gutter-xl">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-secondary">1. اختر الملعب</h2>
              <p className="font-body text-body-md text-on-surface-variant mt-1">جميع الملاعب مزودة بغرف تبديل ملابس، إضاءة ليلية، ومياه شرب مبردة.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg mb-section">
              {fields.map((f) => <PitchCard key={f.id} f={f} selected={form.fieldId === f.id} onSelect={(id) => update('fieldId', id)} />)}
            </div>

            {!done ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                <form onSubmit={submit} noValidate className="lg:col-span-7 bg-surface-container-low border border-outline-variant rounded-hxl p-6 sm:p-8 shadow-sm flex flex-col gap-gutter-md">
                  <h2 className="font-headline text-title-lg text-secondary border-b border-outline-variant pb-3">2. تفاصيل الحجز</h2>

                  <Field id="fieldId" label="الملعب المختار" error={errors.fieldId}>
                    <select id="fieldId" value={form.fieldId} onChange={(e) => update('fieldId', e.target.value)} className={inputCls(errors.fieldId)} {...aria('fieldId')}>
                      {fields.map((f) => <option key={f.id} value={f.id}>{f.name} — {f.price} {CURRENCY}/ساعة</option>)}
                    </select>
                  </Field>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <Field id="date" label="تاريخ الحجز" error={errors.date}>
                      <input id="date" type="date" min={today()} value={form.date} onChange={(e) => update('date', e.target.value)} className={`${inputCls(errors.date)} tabular-nums`} {...aria('date')} />
                    </Field>
                    <Field id="time" label="وقت البداية">
                      <select id="time" value={form.time} onChange={(e) => update('time', e.target.value)} className={`${inputCls()} tabular-nums`}>
                        {TIMES.map((t) => <option key={t.v} value={t.v}>{t.l}</option>)}
                      </select>
                    </Field>
                    <Field id="duration" label="مدة الحجز" error={errors.duration}>
                      <select id="duration" value={form.duration} onChange={(e) => update('duration', e.target.value)} className={`${inputCls(errors.duration)} tabular-nums`} {...aria('duration')}>
                        {DURATIONS.map((d) => <option key={d.v} value={d.v}>{d.l}</option>)}
                      </select>
                    </Field>
                    <Field id="players" label="عدد اللاعبين" error={errors.players}>
                      <input id="players" type="number" min="6" max="24" value={form.players} onChange={(e) => update('players', e.target.value)} className={`${inputCls(errors.players)} tabular-nums`} {...aria('players')} />
                    </Field>
                    <Field id="name" label="اسم الشخص المسؤول" error={errors.name}>
                      <input id="name" type="text" autoComplete="name" placeholder="الاسم الكامل" value={form.name} onChange={(e) => update('name', e.target.value)} className={inputCls(errors.name)} {...aria('name')} />
                    </Field>
                    <Field id="phone" label="رقم الهاتف" error={errors.phone}>
                      <input id="phone" type="tel" inputMode="numeric" autoComplete="tel" placeholder="05XXXXXXXX" value={form.phone} onChange={(e) => update('phone', e.target.value)} className={`${inputCls(errors.phone)} tabular-nums`} {...aria('phone')} />
                    </Field>
                  </div>
                </form>

                <aside className="lg:col-span-5 bg-surface-container-low border border-outline-variant rounded-hxl p-6 sm:p-8 shadow-sm flex flex-col gap-gutter-md lg:sticky lg:top-24" aria-live="polite">
                  <h2 className="font-headline text-title-lg text-secondary border-b border-outline-variant pb-3">ملخص الحجز</h2>
                  <dl className="flex flex-col gap-3 font-body text-body-md">
                    <Row label="الملعب" value={field?.name} />
                    <Row label="التاريخ" value={form.date} />
                    <Row label="وقت البداية" value={TIMES.find((t) => t.v === form.time)?.l} />
                    <Row label="المدة" value={`${form.duration} ساعة`} />
                    <Row label="عدد اللاعبين" value={`${form.players || 0} لاعب`} />
                  </dl>
                  <div className="border-t border-outline-variant pt-4 flex items-center justify-between">
                    <span className="font-title text-title-md text-secondary">التكلفة التقديرية</span>
                    <span className="font-headline text-headline-md text-primary tabular-nums">{total} {CURRENCY}</span>
                  </div>
                  <button type="button" onClick={submit} disabled={status === 'submitting'}
                    className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-hmd bg-primary text-on-primary font-label text-label-lg shadow-sm hover:bg-secondary disabled:opacity-60 transition-colors">
                    <span className="material-symbols-outlined text-lg" aria-hidden="true">event_available</span>
                    <span>{status === 'submitting' ? 'جاري الحجز...' : 'تأكيد الحجز'}</span>
                  </button>
                  {status === 'error' && <p role="alert" className="rounded-h bg-error-container text-on-error-container p-gutter-sm text-body-sm">{message}</p>}
                  <p className="font-body text-body-sm text-outline text-center">الدفع يتم في المركز عند الحضور (حجز تجريبي)</p>
                </aside>
              </div>
            ) : (
              <div role="status" className="max-w-2xl mx-auto bg-surface-container-low border-2 border-success rounded-hxl p-8 text-center flex flex-col items-center gap-gutter-md shadow-sm">
                <div className="w-16 h-16 rounded-full bg-success-container text-success flex items-center justify-center">
                  <span className="material-symbols-outlined text-4xl" aria-hidden="true">stadium</span>
                </div>
                <h2 className="font-headline text-headline-md text-secondary">تم تأكيد حجز الملعب بنجاح!</h2>
                <p className="font-body text-body-lg text-on-surface-variant">
                  شكراً لك {confirmed.name.trim()}! تم تأكيد حجز ({confirmed.fieldName}) بتاريخ {confirmed.date} الساعة {confirmed.timeLabel} لمدة {confirmed.duration} ساعة. التكلفة الإجمالية: {confirmed.total} {CURRENCY}.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-2">
                  <button type="button" onClick={reset} className="px-gutter-lg py-2.5 rounded-hmd bg-primary text-on-primary font-label text-label-md hover:bg-secondary transition-colors">حجز موعد آخر</button>
                  <Link to="/cafeteria" className="px-gutter-lg py-2.5 rounded-hmd border border-outline-variant text-secondary font-label text-label-md hover:bg-surface-container transition-colors">تصفح الكافتيريا</Link>
                </div>
              </div>
            )}
          </section>
        )}
      </div>
    </>
  )
}
