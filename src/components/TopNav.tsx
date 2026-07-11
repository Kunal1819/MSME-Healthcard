export function TopNav({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="h-16 border-b border-border bg-white flex items-center justify-between px-6 shrink-0">
      <div>
        <h1 className="font-display font-semibold text-[17px] tracking-tight text-ink">{title}</h1>
        {subtitle && <p className="text-[12px] text-muted">{subtitle}</p>}
      </div>
      <div className="text-[11px] font-mono text-muted bg-muted-bg px-2.5 py-1 rounded-md">
        {new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
      </div>
    </header>
  );
}
