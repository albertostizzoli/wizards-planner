// Candele fluttuanti e boccino: elementi solo decorativi
const candles = [1, 2, 3, 4, 5, 6, 7];

function Decorations() {
  return (
    <div className="decorations" aria-hidden="true">
      {candles.map((n) => (
        <img
          key={n}
          className={`candle candle-${n}`}
          src="/images/magic/candle.webp"
          alt=""
        />
      ))}

      <img className="snitch" src="/images/magic/snitch.webp" alt="" />
    </div>
  );
}

export default Decorations;
