export default function SectionHeading({ icon: Icon, index, title, kicker }) {
  return (
    <div className="mb-10">
      <div className="flex flex-wrap items-center gap-3.5">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-forest/20 bg-forest-soft text-forest">
          <Icon size={20} aria-hidden="true" />
        </span>
        <div>
          {index && (
            <span className="block font-mono text-xs font-medium uppercase tracking-widest text-terracotta">
              Section {index}
            </span>
          )}
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {title}
          </h2>
        </div>
        <span className="hidden h-px flex-1 bg-line md:block" aria-hidden="true" />
      </div>
      {kicker && <p className="mt-3 max-w-xl text-slate">{kicker}</p>}
    </div>
  );
}
