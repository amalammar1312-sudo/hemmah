export default function MenuCard({ item, onAdd }) {
  return (
    <article className="group card lift overflow-hidden">
      <div className="overflow-hidden"><img src={item.image} alt={item.name} loading="lazy" className="zoom-img h-40 w-full bg-navy-700 object-cover" /></div>
      <div className="p-3">
        <span className="text-xs text-brand">{item.category}</span>
        <h3 className="font-bold">{item.name}</h3>
        <p className="mb-3 text-xs text-slate-500">{item.desc}</p>
        <div className="flex items-center justify-between">
          <span className="text-sm font-extrabold">{item.price} شيكل</span>
          <button className="btn-primary !px-3 !py-1.5 text-xs" onClick={() => onAdd(item)}>أضف للسلة</button>
        </div>
      </div>
    </article>
  );
}
