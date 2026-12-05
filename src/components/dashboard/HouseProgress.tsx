// Valori fissi: i punti veri arriveranno con il Livello 2
const points = 420;
const goal = 600;

function HouseProgress() {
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
          <img src="/images/magic/gryffindor.webp" alt="Stemma di Grifondoro" />
        </div>

        <h3>{points} / {goal}</h3>

        <p>Grifondoro</p>

      </section>

      <blockquote className="house-quote parchment">
        <p>“Non serve rifugiarsi nei sogni e dimenticarsi di vivere.”</p>
        <footer>— Albus Silente</footer>
      </blockquote>
    </>
  );
}

export default HouseProgress;
