export function PatternDivider() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center gap-4 py-2">
      <span className="tribal-rule w-full max-w-56" />
      <span className="diamond" />
      <span className="diamond opacity-50" style={{ width: 5, height: 5 }} />
      <span className="diamond" />
      <span className="tribal-rule w-full max-w-56" />
    </div>
  );
}
