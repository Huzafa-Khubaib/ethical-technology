export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center section-pad">
      <div className="flex flex-col items-center gap-4" role="status" aria-live="polite">
        <span className="h-10 w-10 animate-spin rounded-full border-2 border-purple-600/30 border-t-purple-600" />
        <span className="muted text-sm">Loading Ethical Technology…</span>
      </div>
    </div>
  );
}
