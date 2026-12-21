export function PageBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-160 overflow-hidden"
    >
      <div className="bg-dots absolute inset-0" />
      <div className="bg-accent/15 absolute -top-40 left-1/2 size-130 -translate-x-1/2 rounded-full blur-3xl" />
    </div>
  );
}
