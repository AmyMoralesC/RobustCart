import type { SidePanelId } from "../store/sidePanelStore";

const TABS: readonly { id: SidePanelId; label: string }[] = [
  { id: "cart", label: "Mi pedido" },
  { id: "simulator", label: "Simulador HTTP" },
];

interface SidePanelTabsProps {
  active: SidePanelId;
  cartCount: number;
  onSelect: (panel: SidePanelId) => void;
}

/** Two-tab switcher for the side panel. Each tab controls the panel body below it. */
export function SidePanelTabs({ active, cartCount, onSelect }: SidePanelTabsProps) {
  return (
    <div role="tablist" aria-label="Paneles" className="flex min-w-0 flex-1 gap-1 rounded-xl bg-surface p-1">
      {TABS.map((tab) => {
        const selected = tab.id === active;
        return (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={`panel-${tab.id}`}
            onClick={() => onSelect(tab.id)}
            className={`h-10 min-w-0 flex-1 truncate rounded-lg px-2 text-sm font-semibold transition-colors ${
              selected ? "bg-card text-ink shadow-sm" : "text-muted hover:text-ink"
            }`}
          >
            {tab.label}
            {tab.id === "cart" && cartCount > 0 ? <span className="ml-1 text-brand-strong">({cartCount})</span> : null}
          </button>
        );
      })}
    </div>
  );
}
