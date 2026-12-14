export default function SectionTitle({ title, subtitle, center = false }) {
  return (
    <div className={`mb-6 ${center ? 'text-center' : ''}`}>
      <h2 className="text-2xl font-extrabold text-navy-800">{title}</h2>
      {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
    </div>
  );
}
