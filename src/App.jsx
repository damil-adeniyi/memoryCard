import { Analytics } from "@vercel/analytics/react"
import { useState, useEffect } from 'react';
import Scoreboard from './components/Scoreboard';
import StatusBanner from './components/StatusBanner';
import Card from './components/Cards';
import './styles/App.css';

function shuffleArray(array) {
	const shuffled = [...array];
	for (let i = shuffled.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
	}
	return shuffled;
}

function App() {
	const [cards, setCards] = useState([]);
	const [clickedIds, setClickedIds] = useState([]);
	const [score, setScore] = useState(0);
	const [bestScore, setBestScore] = useState(0);
	const [loading, setLoading] = useState(true);
	const [gameStatus, setGameStatus] = useState('playing'); // 'playing' | 'won' | 'lost'

	useEffect(() => {
		async function fetchPokemon() {
			try {
				const pokemonIds = Array.from({ length: 12 }, (_, i) => i + 1);

				const responses = await Promise.all(
					pokemonIds.map((pokemonId) => {
						return fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`).then(
							(res) => res.json(),
						);
					}),
				);

				const formattedCards = responses.map((pokemon) => ({
					id: pokemon.id,
					name: pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1),
					image: pokemon.sprites.other['official-artwork'].front_default,
				}));

				// Shuffle immediately on mount as required by the assignment
				setCards(shuffleArray(formattedCards));
				setLoading(false);
			} catch (error) {
				console.error('Failed to fetch Pokémon:', error);
				setLoading(false);
			}
		}

		fetchPokemon();
	}, []);

	function handleCardClick(id) {
		// If the previous round just ended (won or lost), reset status on next click
		if (gameStatus !== 'playing') {
			setGameStatus('playing');
		}

		if (clickedIds.includes(id)) {
			// Loss condition
			setScore(0);
			setClickedIds([]);
			setGameStatus('lost');
		} else {
			const newScore = score + 1;
			const updatedClickedIds = [...clickedIds, id];

			if (newScore > bestScore) {
				setBestScore(newScore);
			}

			if (newScore === cards.length) {
				// Win condition: all 12 cards clicked once!
				setScore(0);
				setClickedIds([]);
				setGameStatus('won');
			} else {
				setScore(newScore);
				setClickedIds(updatedClickedIds);
			}
		}

		setCards((prevCards) => shuffleArray(prevCards));
	}

	if (loading) return <div className="loading">Loading cards...</div>;

	return (
		<div className="app">
      <Scoreboard score={score} bestScore={bestScore} />
      <StatusBanner gameStatus={gameStatus} />

      <main className="card-grid">
        {cards.map((card) => (
          <Card key={card.id} card={card} onClick={handleCardClick} />
        ))}
      </main>
    </div>
	);
}

export default App;
