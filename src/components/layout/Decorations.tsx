// Candele fluttuanti e lanterna: elementi solo decorativi
const candles = [1, 2, 3, 4, 5, 6, 7];

function Decorations() {
  return (
    <div className="decorations" aria-hidden="true">
      {candles.map((n) => (
        <img
          key={n}
          className={`candle candle-${n}`}
          src="/images/cutout/candle.webp"
          alt=""
        />
      ))}

      <img className="lantern" src="/images/cutout/golden-ball.webp" alt="" />
    </div>
  );
}

export default Decorations;
