export default function Scoreboard({ score, bestScore }) {
  return (
    <header className="header">
      <div className="title-section">
        <h1>Pokémon Memory Game</h1>
        <h2>Test your Might!</h2>
        <p>Click every Pokémon once, don't click the same one twice!</p>
      </div>

      <div className="scoreboard">
        <div className="score-item">
          Score: <strong>{score}</strong>
        </div>
        <div className="score-item">
          Best Score: <strong>{bestScore}</strong>
        </div>
      </div>
    </header>
  );
}
