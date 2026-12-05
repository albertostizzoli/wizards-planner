import type { House } from "../../types/task";
import { houses } from "../../utils/houses";
import { HOUSE_GOAL } from "../../utils/points";

type HouseProgressProps = {
  house: House;
  points: number;
  onChangeHouse: () => void;
};

function HouseProgress({ house, points, onChangeHouse }: HouseProgressProps) {
  const { name, crest } = houses[house];

  // L'anello si ferma quando è pieno, i punti continuano a salire
  const ringValue = Math.min(points, HOUSE_GOAL);

  return (
    <>
      <section className="house-progress parchment">

        <h2>Punti Casa</h2>

        <div className="house-divider">✦</div>

        <div className="house-emblem">
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle className="ring-track" cx="60" cy="60" r="55" />
            <circle
              className="ring-value"
              cx="60"
              cy="60"
              r="55"
              pathLength={HOUSE_GOAL}
              strokeDasharray={`${ringValue} ${HOUSE_GOAL}`}
            />
          </svg>
          <img src={crest} alt={`Stemma di ${name}`} />
        </div>

        <h3 aria-live="polite">{points} / {HOUSE_GOAL}</h3>

        <button type="button" className="house-change" onClick={onChangeHouse}>
          {name} · Cambia
        </button>

      </section>

      <blockquote className="house-quote parchment">
        <p>“Non serve rifugiarsi nei sogni e dimenticarsi di vivere.”</p>
        <footer>— Albus Silente</footer>
      </blockquote>
    </>
  );
}

export default HouseProgress;
