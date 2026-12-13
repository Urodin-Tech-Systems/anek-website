export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse px-4 py-16 sm:px-6" role="status" aria-label="Loading">
      <div className="h-10 w-64 rounded bg-slate-200" />
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {[0, 1, 2].map((i) => <div key={i} className="h-72 rounded-2xl bg-slate-200" />)}
      </div>
    </div>
  );
}
