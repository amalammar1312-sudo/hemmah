import { Link } from 'react-router-dom';
import { navLinks } from '../../routes.jsx';
import { contactInfo, socialLinks } from '../../data/mock.js';

function LinksColumn({ title, links }) {
  return (
    <div>
      <p className="mb-2 font-bold text-white">{title}</p>
      <ul className="space-y-1">
        {links.map((l) => <li key={l.to}><Link to={l.to} className="hover:text-white">{l.label}</Link></li>)}
      </ul>
    </div>
  );
}

export default function Footer() {
  const half = Math.ceil(navLinks.length / 2);
  return (
    <footer className="bg-navy-900 text-sm text-white/80">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="mb-2 text-lg font-extrabold text-white">همة</p>
          <p className="leading-relaxed">نبدأ بهمة... ونصل للبطولة. مركز رياضي متكامل لتدريب كرة القدم وحجز الملاعب للأطفال والكبار.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {socialLinks.map((s) => (
              <a key={s.label} href={s.href} className="rounded-full border border-white/20 px-3 py-1 text-xs transition-colors hover:bg-white/10 hover:text-white">{s.label}</a>
            ))}
          </div>
        </div>
        <LinksColumn title="روابط سريعة" links={navLinks.slice(0, half)} />
        <LinksColumn title="اكتشف المركز" links={navLinks.slice(half)} />
        <div>
          <p className="mb-2 font-bold text-white">تواصل معنا</p>
          <ul className="space-y-1">
            <li>📞 <span dir="ltr" className="inline-block">{contactInfo.phone}</span></li>
            <li>✉️ {contactInfo.email}</li>
            <li>📍 {contactInfo.address}</li>
            <li>🕓 {contactInfo.hours}</li>
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs text-white/50">© 2026 مركز همة لكرة القدم | HEMMAH FOOTBALL CENTER. جميع الحقوق محفوظة.</p>
    </footer>
  );
}
