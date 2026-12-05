import { useEffect, useRef } from "react";
import { X } from "lucide-react";

import type { House } from "../../types/task";
import { houses } from "../../utils/houses";

interface HouseSelectorProps {
  currentHouse: House | null;
  onSelectHouse: (house: House) => void;
  onClose: () => void;
}

function HouseSelector({
  currentHouse,
  onSelectHouse,
  onClose,
}: HouseSelectorProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  // Esc chiude la finestra solo se una Casa è già stata scelta
  function handleClose() {
    if (currentHouse) onClose();
    else dialogRef.current?.showModal();
  }

  return (
    <dialog
      ref={dialogRef}
      className="house-selector parchment"
      aria-labelledby="house-selector-title"
      onClose={handleClose}
    >
      {currentHouse && (
        <button
          type="button"
          className="house-selector-close"
          onClick={onClose}
          aria-label="Chiudi"
        >
          <X size={20} />
        </button>
      )}

      <h2 id="house-selector-title">Scegli la tua Casa</h2>

      <div className="house-options">
        {(Object.keys(houses) as House[]).map((id) => (
          <button
            key={id}
            type="button"
            className={`house-option ${id === currentHouse ? "selected" : ""}`}
            aria-pressed={id === currentHouse}
            onClick={() => onSelectHouse(id)}
          >
            <img className="house-room" src={houses[id].commonRoom} alt="" />
            <img className="house-crest" src={houses[id].crest} alt="" />
            <strong>{houses[id].name}</strong>
            <span>{houses[id].traits}</span>
          </button>
        ))}
      </div>
    </dialog>
  );
}

export default HouseSelector;
