export default function ImageHero({ image, alt, icon, badge, title, text, py = 'py-14 lg:py-20' }) {
  return (
    <section className="relative bg-secondary text-on-secondary overflow-hidden">
      <div className="absolute inset-0">
        <img src={image} alt={alt} className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-l from-secondary via-secondary/85 to-secondary/50" />
      </div>
      <div className={`relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 ${py}`}>
        <div className="max-w-2xl flex flex-col gap-gutter-sm">
          <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-primary/30 border border-silver/40 font-label text-label-md text-silver">
            <span className="material-symbols-outlined text-base" aria-hidden="true">{icon}</span>
            {badge}
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-secondary">{title}</h1>
          <p className="font-body text-body-lg text-silver">{text}</p>
        </div>
      </div>
    </section>
  )
}
