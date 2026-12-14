export default function Loader({ error }) {
  return (
    <p className={`py-10 text-center text-sm ${error ? 'text-red-600' : 'text-slate-500'}`}>
      {error || 'جاري التحميل...'}
    </p>
  );
}
