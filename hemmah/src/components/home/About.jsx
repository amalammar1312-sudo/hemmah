import { stats } from '../../data/mock.js';

export default function About() {
  return (
    <section className="bg-brand-soft">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-2">
        <div>
          <h2 className="mb-3 text-2xl font-extrabold">بيئة احترافية تصنع الشغف والانضباط</h2>
          <p className="mb-5 text-sm leading-relaxed text-slate-600">نؤمن أن اللاعب الناجح يُبنى بالتدريب الصحيح والبيئة المحفزة. ملاعب بمواصفات عالمية ومدربون متخصصون ومتابعة مستمرة لتطور كل لاعب.</p>
          <div className="grid grid-cols-3 gap-3">
            {stats.map((s) => (
              <div key={s.id} className="card p-3 text-center">
                <p className="text-xl font-extrabold text-brand">{s.value}</p>
                <p className="text-xs text-slate-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="group overflow-hidden rounded-lg"><img loading="lazy" alt="ملاعب مركز همة"
          src="/images/hemmah.png" /></div>
      </div>
    </section>
  );
}
