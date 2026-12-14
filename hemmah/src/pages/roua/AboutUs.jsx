import { Link } from 'react-router-dom'
import { images } from '../../data/rouaImages'

const wrap = 'max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8'

const pillars = [
  { icon: 'visibility', title: 'رؤيتنا', text: 'أن نكون المركز الرياضي الرائد في صناعة المواهب الكروية وبناء جيل رياضي شغوف ومنافس على منصات البطولات.' },
  { icon: 'flag', title: 'رسالتنا', text: 'توفير بيئة تدريبية آمنة ومحفزة بمرافق عالية الجودة، تمكّن الأطفال والكبار من تطوير مهاراتهم والاستمتاع بلعبة كرة القدم.' },
]

const values = [
  { icon: 'verified', title: 'الالتزام', text: 'الانضباط في المواعيد والتدريب أساس كل إنجاز.' },
  { icon: 'handshake', title: 'الروح الرياضية', text: 'احترام المنافس واللعب النظيف في كل مباراة.' },
  { icon: 'trending_up', title: 'التطور', text: 'تحسين مستمر للمهارات الفنية والبدنية.' },
  { icon: 'groups', title: 'العمل الجماعي', text: 'الفوز الحقيقي يتحقق بتكاتف الفريق الواحد.' },
  { icon: 'rocket_launch', title: 'الطموح', text: 'نبدأ بهِمّة عالية ونتطلع دائماً للبطولة.' },
]

const facilities = [
  { img: images.fac1, alt: 'ملاعب 11×11', title: 'ملاعب معتمدة متعددة المقاسات', text: 'ملاعب 5×5 و7×7 و11×11 بعشب صناعي عالي الكثافة.' },
  { img: images.fac2, alt: 'أكاديمية التدريب', title: 'مناطق تدريب وتجهيز', text: 'غرف تبديل مجهزة، أدوات تدريب حديثة، وإشراف طبي أولي.' },
  { img: images.fac3, alt: 'كافتيريا وصالة انتظار', title: 'كافتيريا وجلسات للعائلات', text: 'إطلالة مباشرة على الملاعب مع وجبات صحية ومشروبات متنوعة.' },
]

const badgeTone = { secondary: 'bg-secondary text-on-secondary', primary: 'bg-primary text-on-primary' }

const coaches = [
  { img: images.coach1, name: 'ك. طارق المنصور', group: 'فئة الكبار', tone: 'secondary', role: 'المدير الفني وتدريب التكتيك', years: '11 سنة خبرة تدريبية', bio: 'متخصص في التنظيم التكتيكي وبناء الخطط الجماعية لفرق الكبار، مع تركيز على الانضباط داخل الملعب.', cert: 'رخصة تدريب آسيوية (نموذج)' },
  { img: images.coach2, name: 'ك. سعد الغامدي', group: 'فئة الأطفال', tone: 'primary', role: 'تأسيس المهارات والبراعم', years: '7 سنوات خبرة تدريبية', bio: 'يعمل على غرس أساسيات التمرير والمراوغة وحب الرياضة لدى الأطفال بأسلوب تربوي محفز وممتع.', cert: 'شهادة تدريب الفئات السنية (نموذج)' },
  { img: images.coach3, name: 'ك. فيصل السبيعي', group: 'الأطفال والكبار', tone: 'secondary', role: 'اللياقة البدنية وحراسة المرمى', years: '9 سنوات خبرة تدريبية', bio: 'يركز على رفع التحمل البدني، سرعة رد الفعل، وإعداد حراس المرمى بأحدث التمارين الميدانية.', cert: 'دبلوم الإعداد البدني (نموذج)' },
  { img: images.coach4, name: 'ك. ريم الحربي', group: 'فئة الأطفال', tone: 'primary', role: 'تطوير الناشئات والتنسيق الحركي', years: '6 سنوات خبرة تدريبية', bio: 'متخصصة في تنمية التوازن والمهارات الحركية للبراعم والناشئات وبناء الثقة والروح الجماعية.', cert: 'دورة تدريب البراعم المعتمدة (نموذج)' },
]

const h2 = 'font-headline text-headline-lg-mobile lg:text-headline-lg text-secondary'

export default function AboutUs() {
  return (
    <>
      <title>من نحن | مركز هِمّة لكرة القدم — HEMMAH</title>
      <meta name="description" content="تعرف على مركز هِمّة لكرة القدم: قصتنا ورؤيتنا ورسالتنا وقيمنا ومرافق المركز ونخبة مدربينا." />

      <div>
        <section className="bg-surface-container-low border-b border-outline-variant">
          <div className={`${wrap} py-14 lg:py-20`}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <div className="lg:col-span-6 flex flex-col gap-gutter-md">
                <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-md">قصة هِمّة</span>
                <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-secondary">هِمّة… أكثر من مجرد ملعب</h1>
                <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                  نحن مجتمع رياضي متكامل يؤمن بأن كرة القدم مدرسة للحياة، تغرس الانضباط والعمل الجماعي والثقة بالنفس في نفوس الصغار والكبار على حد سواء.
                </p>
              </div>
              <div className="lg:col-span-6">
                <img src={images.aboutHero} alt="مركز هِمّة لكرة القدم" className="w-full h-80 object-cover rounded-hxl border border-outline-variant shadow-sm" />
              </div>
            </div>
          </div>
        </section>
        <section className={`${wrap} py-section`}>
          <div className="max-w-3xl mb-gutter-xl">
            <h2 className={`${h2} mb-3`}>قصتنا وهدفنا</h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              انطلقت فكرة مركز هِمّة لتقديم وجهة رياضية واحدة تجمع بين معايير الملاعب الاحترافية، وبرامج التدريب المنهجية، والخدمات المساندة التي تجعل من كل زيارة تجربة رياضية واجتماعية متكاملة.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {pillars.map((p) => (
              <article key={p.title} className="bg-surface-container-low border border-outline-variant rounded-hxl p-gutter-xl shadow-sm flex flex-col gap-gutter-sm">
                <div className="w-12 h-12 rounded-hmd bg-primary-container text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl" aria-hidden="true">{p.icon}</span>
                </div>
                <h3 className="font-headline text-headline-md text-secondary">{p.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant">{p.text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="bg-surface-container border-y border-outline-variant">
          <div className={`${wrap} py-section`}>
            <h2 className={`${h2} mb-gutter-xl`}>قيمنا الأساسية</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md">
              {values.map((v) => (
                <div key={v.title} className="bg-surface-container-low border border-outline-variant rounded-hlg p-gutter-lg flex flex-col gap-2">
                  <span className="material-symbols-outlined text-primary text-2xl" aria-hidden="true">{v.icon}</span>
                  <h3 className="font-title text-title-md text-secondary">{v.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">{v.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className={`${wrap} py-section`}>
          <h2 className={`${h2} mb-gutter-xl`}>مرافق المركز</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg mb-section">
            {facilities.map((f) => (
              <article key={f.title} className="bg-surface-container-low border border-outline-variant rounded-hlg overflow-hidden shadow-sm">
                <img src={f.img} alt={f.alt} className="w-full h-48 object-cover" />
                <div className="p-gutter-lg">
                  <h3 className="font-title text-title-md text-secondary">{f.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant mt-1">{f.text}</p>
                </div>
              </article>
            ))}
          </div>

          <div id="coaches-section" className="mb-section">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
              <div className="max-w-2xl flex flex-col gap-gutter-xs">
                <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-primary-container text-secondary font-label text-label-md">
                  <span className="material-symbols-outlined text-base" aria-hidden="true">sports</span>
                  مدربونا
                </span>
                <h2 className={h2}>وراء كل بطل… مدرب يصنع الفرق</h2>
                <p className="font-body text-body-md text-on-surface-variant">تعرّف على فريقنا التدريبي، أصحاب الخبرة والشغف الذين يرافقون لاعبينا في رحلتهم نحو التميز.</p>
              </div>
              <a href="#coaches-grid" className="self-start md:self-auto inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded-hmd bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors shrink-0">
                <span className="material-symbols-outlined text-lg" aria-hidden="true">groups</span>
                <span>تعرّف على مدربينا</span>
              </a>
            </div>

            <div id="coaches-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
              {coaches.map((c) => (
                <article key={c.name} className="group bg-surface-container-low border border-outline-variant rounded-hlg overflow-hidden shadow-sm hover:border-primary hover:shadow-md transition-colors duration-state-change flex flex-col justify-between">
                  <div>
                    <div className="relative overflow-hidden bg-surface-container">
                      <img src={c.img} alt={`الكابتن ${c.name.replace('ك. ', '')}`} className="w-full h-72 object-cover object-top" />
                      <span className={`absolute top-3 right-3 px-3 py-1 rounded-full font-label text-label-sm ${badgeTone[c.tone]}`}>{c.group}</span>
                    </div>
                    <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                      <div>
                        <h3 className="font-headline text-title-lg text-secondary">{c.name}</h3>
                        <p className="font-label text-label-md text-primary mt-0.5">{c.role}</p>
                      </div>
                      <div className="flex items-center gap-2 text-body-sm text-on-surface-variant tabular-nums">
                        <span className="material-symbols-outlined text-primary text-base" aria-hidden="true">workspace_premium</span>
                        <span>{c.years}</span>
                      </div>
                      <p className="font-body text-body-sm text-on-surface-variant text-pretty">{c.bio}</p>
                    </div>
                  </div>
                  <div className="px-gutter-lg py-3 border-t border-outline-variant bg-surface flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary text-base" aria-hidden="true">verified</span>
                    <span className="font-label text-label-sm text-secondary">{c.cert}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="bg-secondary text-on-secondary rounded-hxl p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-gutter-xl">
            <div className="max-w-2xl">
              <h2 className="font-headline text-headline-md text-on-secondary mb-2">لماذا يختار اللاعبون مركز هِمّة؟</h2>
              <p className="font-body text-body-md text-silver">لأننا نجمع بين جودة الملاعب، التنظيم الدقيق للمواعيد، المدربين المعتمدين، والأجواء العائلية الآمنة في مكان واحد.</p>
            </div>
            <Link to="/contact" className="px-gutter-lg py-3 rounded-hmd bg-primary text-on-primary font-label text-label-lg hover:bg-on-primary hover:text-secondary transition-colors shrink-0">تواصل معنا</Link>
          </div>
        </section>
      </div>
    </>
  )
}
