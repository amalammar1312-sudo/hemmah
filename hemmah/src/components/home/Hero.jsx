import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative bg-navy-900 bg-cover bg-center text-white"
      style={{ backgroundImage: "linear-gradient(rgba(15,27,61,.82),rgba(15,27,61,.92)), url('https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1400&q=60')" }}>
      <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <h1 className="max-w-xl text-3xl font-extrabold leading-snug md:text-5xl">كل بطولة تبدأ بخطوة... وخطواتك تبدأ من همة</h1>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/80">منصة رياضية متكاملة تجمع بين التدريب الاحترافي والأنشطة والترفيه، لتبني لاعباً قوياً ومنضبطاً داخل الملعب وخارجه.</p>
        <div className="mt-6 flex gap-3">
          <Link to="/contact" className="btn-primary">سجّل الآن</Link>
          <Link to="/cafeteria" className="btn-light">تصفح الكافتيريا</Link>
        </div>
      </div>
    </section>
  );
}
