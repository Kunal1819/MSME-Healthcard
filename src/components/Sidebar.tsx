import { useState } from "react";
import { Gauge, LayoutGrid, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../lib/utils";

export type Tab = "assessment" | "portfolio";

export function Sidebar({ tab, onTab }: { tab: Tab; onTab: (t: Tab) => void }) {
  const [collapsed, setCollapsed] = useState(false);

  const NAV: { label: string; icon: typeof Gauge; tab: Tab }[] = [
    { label: "Assessment", icon: Gauge, tab: "assessment" },
    { label: "Portfolio", icon: LayoutGrid, tab: "portfolio" },
  ];

  return (
    <aside
      className={cn(
        "border-r border-border bg-white flex flex-col transition-[width] duration-200 ease-out shrink-0",
        collapsed ? "w-[68px]" : "w-64"
      )}
    >
      <div className="h-16 flex items-center px-4 border-b border-border gap-3">
        <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center text-white text-sm font-semibold shrink-0 shadow-sm font-display">
          CD
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <div className="font-display font-semibold text-[15px] leading-tight tracking-tight truncate">
              Credit Desk
            </div>
            <div className="text-[11px] text-muted truncate">IDBI Innovate 2026</div>
          </div>
        )}
      </div>

      <nav className="flex-1 py-4 px-2.5 space-y-1">
        {NAV.map((item) => {
          const active = item.tab === tab;
          return (
            <button
              key={item.tab}
              onClick={() => onTab(item.tab)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors text-left",
                active
                  ? "bg-accent-soft text-accent-dark font-medium"
                  : "text-muted hover:bg-muted-bg hover:text-ink"
              )}
            >
              <item.icon size={18} strokeWidth={1.75} className="shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      <div className="p-2.5 border-t border-border">
        <div className={cn("text-[11px] text-muted px-2.5 pb-2", collapsed && "hidden")}>
          Data Mode: <span className="font-medium text-ink">Mock</span> (sandbox integration ready)
        </div>
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="w-full p-2 flex items-center justify-center gap-2 text-xs text-muted hover:text-ink rounded-lg hover:bg-muted-bg transition-colors"
        >
          {collapsed ? <ChevronRight size={16} /> : <><ChevronLeft size={16} /> Collapse</>}
        </button>
      </div>
    </aside>
  );
}
