import type { House } from "../../types/task";
import { houses } from "../../utils/houses";

// Valori fissi: i punti veri arriveranno con il Livello 2
const points = 420;
const goal = 600;

interface HouseProgressProps {
  house: House;
  onChangeHouse: () => void;
}

function HouseProgress({ house, onChangeHouse }: HouseProgressProps) {
  const { name, crest } = houses[house];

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
              pathLength={goal}
              strokeDasharray={`${points} ${goal}`}
            />
          </svg>
          <img src={crest} alt={`Stemma di ${name}`} />
        </div>

        <h3>{points} / {goal}</h3>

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
