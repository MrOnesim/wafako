export default function Loading() {
  return (
    <section className="section-space relative overflow-hidden">
      <div className="shell">
        <div className="animate-pulse space-y-6">
          <div className="h-4 w-40 rounded-full bg-cream/10" />
          <div className="h-12 w-2/3 rounded-xl bg-cream/10" />
          <div className="h-4 w-1/2 rounded-full bg-cream/10" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="card-dark h-72 animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
