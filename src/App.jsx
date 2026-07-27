// File: src/App.js
import React, { useState } from 'react';
import StartGame from './components/StartGame/StartGame';
import Game from './components/game/Game';

function App() {
  const [gameStarted, setGameStarted] = useState(false);

  const toggleGame = () => {
    setGameStarted(!gameStarted);
  };

  return (
    <div>
      {!gameStarted ? (
        <StartGame toggle={toggleGame} />) : (<Game />)}
    </div>
  );
}

export default App;
