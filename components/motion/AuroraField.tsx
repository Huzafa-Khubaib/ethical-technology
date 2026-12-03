export function AuroraField() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="anim-drift-a absolute -left-24 -top-32 h-96 w-96 rounded-full bg-[#7C3AED]/25 blur-3xl" />
      <div className="anim-drift-b absolute right-0 top-24 h-96 w-96 rounded-full bg-[#3B82F6]/20 blur-3xl" />
      <div className="anim-drift-c absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-[#22D3EE]/15 blur-3xl" />
    </div>
  );
}
