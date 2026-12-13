export default function StatusBanner({ gameStatus }) {
  if (gameStatus === 'playing') return null;

  return (
    <div className={`status-banner ${gameStatus === 'won' ? 'win' : 'lose'}`}>
      {gameStatus === 'won'
        ? 'You caught them all! Click any card to play again.'
        : 'Oops! You already clicked that Pokémon. Click any card to try again!'}
    </div>
  );
}
