"use client";

import { useCatalogFilters } from "../store/catalogFilters";

/** Price slider step: ₡500, in minor units. */
const PRICE_STEP_CENTS = 50000;

interface PriceFilterProps {
  /** Highest price in the catalog, used as the slider's upper bound. */
  catalogMaxCents: number;
}

export function PriceFilter({ catalogMaxCents }: PriceFilterProps) {
  const minPriceCents = useCatalogFilters((state) => state.minPriceCents);
  const maxPriceCents = useCatalogFilters((state) => state.maxPriceCents);
  const setMinPriceCents = useCatalogFilters((state) => state.setMinPriceCents);
  const setMaxPriceCents = useCatalogFilters((state) => state.setMaxPriceCents);

  const sliderMax = Math.ceil(catalogMaxCents / PRICE_STEP_CENTS) * PRICE_STEP_CENTS;
  const sliderValue = maxPriceCents ?? sliderMax;

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3">
        <PriceInput label="Mínimo" valueCents={minPriceCents} onChange={setMinPriceCents} />
        <PriceInput label="Máximo" valueCents={maxPriceCents} onChange={setMaxPriceCents} />
      </div>
      <input
        type="range"
        aria-label="Precio máximo"
        min={0}
        max={sliderMax}
        step={PRICE_STEP_CENTS}
        value={sliderValue}
        onChange={(event) => setMaxPriceCents(Number(event.target.value))}
        className="w-full accent-brand"
      />
    </div>
  );
}

function PriceInput({
  label,
  valueCents,
  onChange,
}: {
  label: string;
  valueCents: number | null;
  onChange: (value: number | null) => void;
}) {
  return (
    <label className="flex flex-col gap-1 rounded-xl border border-line bg-card px-3 py-2 transition-colors focus-within:border-brand">
      <span className="text-xs text-muted">{label}</span>
      <span className="flex items-center gap-1 text-sm font-semibold text-ink">
        ₡
        <input
          inputMode="numeric"
          aria-label={`Precio ${label.toLowerCase()} en colones`}
          value={valueCents === null ? "" : String(valueCents / 100)}
          placeholder="—"
          onChange={(event) => {
            const digits = event.target.value.replace(/\D/g, "");
            onChange(digits === "" ? null : Number(digits) * 100);
          }}
          className="w-full min-w-0 bg-transparent outline-none"
        />
      </span>
    </label>
  );
}
