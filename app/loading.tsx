export default function Loading() {
  return (
    <div className="container-px flex min-h-[60vh] flex-col items-center justify-center gap-4 py-20">
      <span className="h-10 w-10 animate-spin rounded-full border-2 border-forest/20 border-t-gold" />
      <p className="text-sm font-medium text-muted">Chargement…</p>
    </div>
  );
}
