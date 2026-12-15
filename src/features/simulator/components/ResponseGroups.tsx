import { RESPONSE_GROUPS } from "../constants";
import type { SimulatedOutcome } from "../store/simulatorStore";
import { isFailure, isSameOutcome } from "../utils/outcome";

interface ResponseGroupsProps {
  value: SimulatedOutcome;
  onSelect: (outcome: SimulatedOutcome) => void;
}

/** Grid of the 15 responses. Each button is a toggle (aria-pressed), so the active one is announced. */
export function ResponseGroups({ value, onSelect }: ResponseGroupsProps) {
  return (
    <div className="flex flex-col gap-4">
      {RESPONSE_GROUPS.map((group) => (
        <fieldset key={group.title} className="min-w-0">
          <legend className="mb-2 text-sm font-semibold text-ink">{group.title}</legend>
          <div className="grid grid-cols-2 gap-2">
            {group.options.map((option) => {
              const active = isSameOutcome(option.outcome, value);
              const tone = active
                ? isFailure(option.outcome)
                  ? "bg-danger-soft text-danger ring-2 ring-danger"
                  : "bg-brand-soft text-brand-strong ring-2 ring-brand"
                : "bg-surface text-ink ring-1 ring-line hover:ring-brand";
              return (
                <button
                  key={option.label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelect(option.outcome)}
                  className={`min-h-11 rounded-xl px-3 py-2 text-left text-sm font-medium transition-colors ${tone}`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}
    </div>
  );
}
