import { Heart } from "lucide-react";

interface FavoriteButtonProps {
  pressed: boolean;
  productName: string;
  onToggle: () => void;
}

/** Toggle button. The label stays constant; aria-pressed carries the state. */
export function FavoriteButton({ pressed, productName, onToggle }: FavoriteButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      aria-label={`Guardar ${productName} en favoritos`}
      onClick={onToggle}
      className="absolute right-3 top-3 flex size-11 items-center justify-center rounded-full bg-card/95 shadow-sm transition-transform active:scale-90"
    >
      <Heart aria-hidden="true" size={18} className={pressed ? "fill-danger text-danger" : "text-ink"} />
    </button>
  );
}
