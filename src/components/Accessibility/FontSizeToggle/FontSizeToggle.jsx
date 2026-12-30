import { useFontSize } from "../../../contexts/FontSizeContext";
import "./FontSizeToggle.css";

export default function FontSizeToggle() {
  const { fonteGrande, alternarFonteGrande } = useFontSize();

  return (
    <div className="mainrh-font-toggle">
      <button
        type="button"
        className="mainrh-font-toggle__button"
        onClick={alternarFonteGrande}
        aria-pressed={fonteGrande}
      >
        Fonte grande
      </button>

      <span className="mainrh-sr-only" aria-live="polite" aria-atomic="true">
        {fonteGrande
          ? "Fonte grande ativada"
          : "Fonte grande desativada"}
      </span>
    </div>
  );
}