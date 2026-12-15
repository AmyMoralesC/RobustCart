interface Option<T extends string> {
  value: T;
  label: string;
}

interface SegmentedControlProps<T extends string> {
  legend: string;
  /** Keeps the legend for screen readers only when the layout already says it. */
  legendHidden?: boolean;
  name: string;
  options: readonly Option<T>[];
  value: T;
  onChange: (value: T) => void;
}

/**
 * Pill-style radio group. Real radio inputs stay in the DOM (visually hidden),
 * so keyboard and screen-reader behaviour is native.
 */
export function SegmentedControl<T extends string>({
  legend,
  legendHidden = false,
  name,
  options,
  value,
  onChange,
}: SegmentedControlProps<T>) {
  return (
    <fieldset className="min-w-0">
      <legend className={legendHidden ? "sr-only" : "mb-2 text-sm font-semibold text-ink"}>{legend}</legend>
      {/* Padding keeps the active ring from being clipped by the scroll region. */}
      <div className="flex gap-2 p-0.5">
        {options.map((option) => {
          const active = option.value === value;
          return (
            <label
              key={option.value}
              className={`flex h-11 flex-1 cursor-pointer items-center justify-center rounded-xl px-2 text-sm font-medium transition-colors focus-within:ring-2 focus-within:ring-brand ${
                active ? "bg-brand-soft text-brand-strong ring-2 ring-brand" : "bg-surface text-ink ring-1 ring-line hover:ring-brand"
              }`}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={active}
                onChange={() => onChange(option.value)}
                className="sr-only"
              />
              {option.label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
