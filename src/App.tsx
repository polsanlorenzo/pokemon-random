import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

type Generation = {
  id: number;
  label: string;
  range: [number, number];
};

const generations: Generation[] = [
  { id: 1, label: 'Generation 1', range: [1, 151] },
  { id: 2, label: 'Generation 2', range: [152, 251] },
  { id: 3, label: 'Generation 3', range: [252, 386] },
  { id: 4, label: 'Generation 4', range: [387, 493] },
  { id: 5, label: 'Generation 5', range: [494, 649] },
  { id: 6, label: 'Generation 6', range: [650, 721] },
  { id: 7, label: 'Generation 7', range: [722, 809] },
  { id: 8, label: 'Generation 8', range: [810, 905] },
  { id: 9, label: 'Generation 9', range: [906, 1025] },
];

function App() {
  const [selectedGenerations, setSelectedGenerations] = useState<string[]>(['1']);
  const [pokemonImage, setPokemonImage] = useState<string | null>(null);
  const [pokemonName, setPokemonName] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSelectGeneration = (id: string) => {
    setSelectedGenerations((prev) =>
      prev.includes(id)
        ? prev.filter((gen) => gen !== id)
        : [...prev, id]
    );
  };

  const getRandomPokemon = async () => {
    if (selectedGenerations.length === 0) return alert('Please select at least one generation.');

    setLoading(true);

    try {
      // Get all selected ID ranges
      const ranges = selectedGenerations.map((id) => {
        const gen = generations.find((g) => g.id.toString() === id);
        return gen?.range ?? [1, 1];
      });

      // Flatten all possible IDs
      const allIds: number[] = ranges.flatMap(([start, end]) =>
        Array.from({ length: end - start + 1 }, (_, i) => start + i)
      );

      // Pick a random ID
      const randomId = allIds[Math.floor(Math.random() * allIds.length)];

      // Fetch Pokémon
      const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
      const data = response.data;

      setPokemonImage(data.sprites.other['official-artwork'].front_default || data.sprites.front_default);
      setPokemonName(data.name);
    } catch (error) {
      console.error('Error fetching Pokémon:', error);
      alert('Failed to fetch Pokémon. Try again!');
    }

    setLoading(false);
  };

  return (
    <div className="app-container">
      <h1>🎲 Random Pokémon Generator</h1>

      <div className="generation-selector">
        <p>Select Generations:</p>
        <div className="generation-buttons">
          {generations.map((gen) => (
            <button
              key={gen.id}
              className={selectedGenerations.includes(gen.id.toString()) ? 'selected' : ''}
              onClick={() => handleSelectGeneration(gen.id.toString())}
            >
              {gen.label}
            </button>
          ))}
        </div>
      </div>

      <button className="generate-button" onClick={getRandomPokemon} disabled={loading}>
        {loading ? 'Loading...' : 'Show Random Pokémon'}
      </button>

      {pokemonImage && (
        <div className="pokemon-display">
          <h2>{pokemonName?.toUpperCase()}</h2>
          <img src={pokemonImage} alt={pokemonName || 'Random Pokémon'} />
        </div>
      )}
    </div>
  );
}

export default App;
