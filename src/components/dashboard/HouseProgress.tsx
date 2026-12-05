// Valori fissi: i punti veri arriveranno con il Livello 2
const points = 420;
const goal = 600;

function HouseProgress() {
  return (
    <>
      <section className="house-progress parchment">

        <h2>House Progress</h2>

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
          <img src="/images/cutout/gryffindor.webp" alt="Gryffindor crest" />
        </div>

        <h3>{points} / {goal}</h3>

        <p>House Points</p>

      </section>

      <blockquote className="house-quote parchment">
        <p>“It does not do to dwell on dreams and forget to live.”</p>
        <footer>— Albus Dumbledore</footer>
      </blockquote>
    </>
  );
}

export default HouseProgress;
