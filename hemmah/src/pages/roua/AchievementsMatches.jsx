import useFetch from '../../hooks/useFetch'
import { getAchievements } from '../../services/api'
import ImageHero from '../../components/roua/ImageHero'
import { images } from '../../data/rouaImages'

const wrap = 'max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8'
const h2 = 'font-headline text-headline-lg-mobile lg:text-headline-lg text-secondary'

const statusTone = {
  warning: 'bg-warning-container text-on-warning-container',
  success: 'bg-success-container text-on-success-container',
  primary: 'bg-primary-container text-on-primary-container',
}
const outcomes = {
  win: { label: 'فوز هِمّة', cls: 'text-success' },
  draw: { label: 'تعادل', cls: 'text-primary' },
  loss: { label: 'خسارة', cls: 'text-error' },
}

function SectionHeading({ title, text }) {
  return (
    <div className="mb-gutter-xl">
      <h2 className={h2}>{title}</h2>
      <p className="font-body text-body-md text-on-surface-variant mt-1">{text}</p>
    </div>
  )
}

function TrophyCard({ t }) {
  return (
    <article className="bg-surface-container-low border border-outline-variant rounded-hlg overflow-hidden shadow-sm flex flex-col">
      <img src={t.img} alt={t.alt} className="w-full h-44 object-cover" />
      <div className="p-gutter-lg flex flex-col gap-gutter-xs">
        <span className="font-label text-label-sm text-primary tabular-nums">{t.date}</span>
        <h3 className="font-title text-title-lg text-secondary">{t.title}</h3>
        <p className="font-label text-label-md text-on-surface-variant">{t.subtitle}</p>
        <p className="font-body text-body-sm text-on-surface-variant mt-1">{t.text}</p>
      </div>
    </article>
  )
}

function UpcomingCard({ m }) {
  return (
    <article className="bg-surface border border-outline-variant rounded-hlg p-gutter-lg flex flex-col justify-between gap-gutter-md">
      <div className="flex items-center justify-between">
        <span className="font-label text-label-sm text-secondary">{m.competition}</span>
        <span className={`px-3 py-1 rounded-full font-label text-label-sm ${statusTone[m.statusTone]}`}>{m.status}</span>
      </div>
      <div className="text-center py-2">
        <h3 className="font-title text-title-lg text-secondary">{m.title}</h3>
        <p className="font-body text-body-sm text-on-surface-variant mt-1">{m.venue}</p>
      </div>
      <div className="border-t border-outline-variant pt-3 flex items-center justify-between font-label text-label-md text-secondary tabular-nums">
        <span>{m.date}</span>
        <span>{m.time}</span>
      </div>
    </article>
  )
}

function ResultRow({ m }) {
  const o = outcomes[m.outcome]
  return (
    <article className="bg-surface-container-low border border-outline-variant rounded-hlg p-gutter-lg shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
      <div className="flex flex-col gap-1">
        <span className="font-label text-label-sm text-outline tabular-nums">{m.meta}</span>
        <h3 className="font-title text-title-lg text-secondary">{m.title}</h3>
        <p className="font-body text-body-sm text-on-surface-variant">{m.scorers}</p>
      </div>
      <div className="flex items-center gap-4 shrink-0">
        <div className="px-5 py-2 rounded-hmd bg-secondary text-on-secondary font-headline text-headline-md tabular-nums" aria-label={`النتيجة ${m.score}`}>{m.score}</div>
        <span className={`font-label text-label-sm ${o.cls}`}>{o.label}</span>
      </div>
    </article>
  )
}

export default function AchievementsMatches() {
  const { data, loading, error } = useFetch(getAchievements)

  return (
    <>
      <title>الإنجازات والمباريات | مركز هِمّة لكرة القدم — HEMMAH</title>
      <meta name="description" content="كؤوس وميداليات مركز هِمّة، المباريات القادمة، ونتائج المباريات السابقة." />

      <div>
        <ImageHero image={images.achHero} alt="كؤوس وإنجازات مركز هِمّة" icon="emoji_events" badge="سجل الأبطال والمنافسات"
          title="إنجازات نفخر بها… وبطولات نصنعها"
          text="نحتفي بجهود لاعبينا في جميع الفئات، ونتابع معكم جدول المباريات القادمة ونتائج اللقاءات السابقة."
          py="py-16 lg:py-20" />

        {loading && <p role="status" className={`${wrap} py-section text-body-lg text-on-surface-variant`}>جاري التحميل...</p>}
        {error && <p role="alert" className={`${wrap} py-section text-body-lg text-error`}>{error}</p>}

        {!loading && !error && (
          <>
            <section className={`${wrap} py-section`}>
              <SectionHeading title="كؤوس وميداليات المركز" text="أبرز البطولات التي حققتها فرق وأكاديمية هِمّة." />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">{data.trophies.map((t) => <TrophyCard key={t.id} t={t} />)}</div>
            </section>

            <section className="bg-surface-container-low border-y border-outline-variant">
              <div className={`${wrap} py-section`}>
                <SectionHeading title="المباريات القادمة" text="مواعيد اللقاءات الرسمية والودية على ملاعب المركز." />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">{data.upcoming.map((m) => <UpcomingCard key={m.id} m={m} />)}</div>
              </div>
            </section>

            <section className={`${wrap} py-section`}>
              <SectionHeading title="نتائج المباريات السابقة" text="تفاصيل النتائج النهائية ومسجلي الأهداف." />
              <div className="flex flex-col gap-gutter-md">{data.results.map((m) => <ResultRow key={m.id} m={m} />)}</div>
            </section>
          </>
        )}
      </div>
    </>
  )
}
