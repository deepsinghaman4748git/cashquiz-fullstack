import React, { useState } from 'react';
import useSocket from '../hooks/useSocket.js';

export default function LudoGame({ matchId, user }) {
  const [diceValue, setDiceValue] = useState(null);
  const [gameState, setGameState] = useState({});
  const [winner, setWinner] = useState(null);
  const [currentTurn, setCurrentTurn] = useState(null);

  // Event handlers for socket events
  const onEvents = {
    diceRolled: ({ playerId, diceValue }) => {
      setDiceValue(diceValue);
      setCurrentTurn(playerId);
    },
    gameStateUpdated: (newGameState) => {
      setGameState(newGameState);
    },
    matchCompleted: ({ winnerId }) => {
      setWinner(winnerId);
    },
  };

  // Get emit function from useSocket hook
  const emit = useSocket(matchId, onEvents);

  const rollDice = () => {
    emit('rollDice', { matchId, playerId: user._id });
  };

  const updateGameState = (newState) => {
    setGameState(newState);
    emit('updateGameState', { matchId, gameState: newState });
  };

  const finishMatch = () => {
    emit('matchResult', { matchId, winnerId: user._id });
  };

  return (
    <div>
      <h1>Ludo Match: {matchId}</h1>
      <p>Current Turn: {currentTurn === user._id ? 'Your Turn' : 'Opponent\'s Turn'}</p>
      <p>Dice Roll: {diceValue}</p>
      <button onClick={rollDice} disabled={winner !== null}>Roll Dice</button>
      <button onClick={() => updateGameState({ ...gameState, /* your updated state here */ })}>Update Game State</button>
      {winner && (
        <div>
          <h2>Match Finished!</h2>
          <p>Winner: {winner === user._id ? 'You' : 'Opponent'}</p>
          <button onClick={finishMatch}>Confirm Winner</button>
        </div>
      )}
    </div>
  );
}
