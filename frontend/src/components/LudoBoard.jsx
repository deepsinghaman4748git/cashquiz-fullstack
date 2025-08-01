import React, { useEffect, useState } from 'react';
import Token from './Token';

// Same as before
export const PATH = [
  { x: 20, y: 360 }, { x: 60, y: 360 }, { x: 100, y: 360 }, { x: 140, y: 360 }, { x: 180, y: 360 }, { x: 220, y: 360 },
  { x: 260, y: 360 }, { x: 300, y: 360 }, { x: 340, y: 360 }, { x: 360, y: 340 }, { x: 360, y: 300 }, { x: 360, y: 260 },
  { x: 360, y: 220 }, { x: 360, y: 180 }, { x: 360, y: 140 }, { x: 360, y: 100 }, { x: 360, y: 60 }, { x: 360, y: 20 },
  { x: 320, y: 20 }, { x: 280, y: 20 }, { x: 240, y: 20 }, { x: 200, y: 20 }, { x: 160, y: 20 }, { x: 120, y: 20 },
  { x: 80, y: 20 }, { x: 40, y: 20 }, { x: 20, y: 40 }, { x: 20, y: 80 }, { x: 20, y: 120 }, { x: 20, y: 160 },
  { x: 20, y: 200 }, { x: 20, y: 240 }, { x: 20, y: 280 }, { x: 20, y: 320 }, { x: 20, y: 360 },
];

const HOME_POSITIONS = {
  player1: [
    { x: 20, y: 380 },
    { x: 60, y: 380 },
    { x: 20, y: 420 },
    { x: 60, y: 420 },
  ],
  player2: [
    { x: 380, y: 20 },
    { x: 420, y: 20 },
    { x: 380, y: 60 },
    { x: 420, y: 60 },
  ],
};

const SAFE_POSITIONS = [0, 8, 13, 21, 26, 34]; // you can expand this list based on PATH

export default function LudoBoard({ gameState, playerId, players, setGameState }) {
  const [dice, setDice] = useState(null);
  const [turnIndex, setTurnIndex] = useState(gameState.turnIndex);

  const currentPlayerId = players[turnIndex];
  const isCurrentPlayer = playerId === currentPlayerId;

  const rollDice = () => {
    if (!isCurrentPlayer || dice !== null) return;
    const roll = Math.floor(Math.random() * 6) + 1;
    setDice(roll);
  };

  const handleTokenClick = (tokenIndex) => {
    if (!isCurrentPlayer || dice === null) return;

    const newPieces = { ...gameState.pieces };
    const tokenPositions = [...(newPieces[playerId] || [-1, -1, -1, -1])];
    const currentPos = tokenPositions[tokenIndex];

    if (currentPos === -1 && dice === 6) {
      // Bring token onto board
      tokenPositions[tokenIndex] = 0;
    } else if (currentPos >= 0 && currentPos + dice < PATH.length) {
      // Move token forward
      const newPos = currentPos + dice;

      // Check for kill
      for (const enemyId of players) {
        if (enemyId === playerId) continue;

        const enemyTokens = [...(newPieces[enemyId] || [-1, -1, -1, -1])];
        for (let i = 0; i < enemyTokens.length; i++) {
          if (enemyTokens[i] === newPos && !SAFE_POSITIONS.includes(newPos)) {
            enemyTokens[i] = -1; // send to home
          }
        }
        newPieces[enemyId] = enemyTokens;
      }

      tokenPositions[tokenIndex] = newPos;
    } else {
      return; // Invalid move
    }

    newPieces[playerId] = tokenPositions;
    setGameState({
      pieces: newPieces,
      turnIndex: dice === 6 ? turnIndex : (turnIndex + 1) % players.length,
      diceValue: null,
    });
    setDice(null);
  };

  useEffect(() => {
    const playerTokens = gameState.pieces[playerId] || [-1, -1, -1, -1];
    if (playerTokens.every((pos) => pos === PATH.length - 1)) {
      alert("🎉 You Win!");
    }
  }, [gameState]);

  return (
    <div className="relative w-[440px] h-[500px] bg-green-200 border-4 border-black mx-auto my-6 rounded-lg">
      <div className="p-2 text-center">
        <p className="mb-1">🎯 Turn: <strong>{currentPlayerId}</strong></p>
        <p className="mb-2">🎲 Dice: <strong>{dice ?? "-"}</strong></p>
        {isCurrentPlayer && (
          <button
            onClick={rollDice}
            className="bg-blue-600 text-white px-4 py-1 rounded shadow"
            disabled={dice !== null}
          >
            Roll Dice
          </button>
        )}
      </div>

      {/* Tokens */}
      {players.map((pId, idx) => {
        const color = idx === 0 ? 'bg-red-600' : 'bg-blue-600';
        const tokenPositions = gameState.pieces[pId] || [-1, -1, -1, -1];

        return tokenPositions.map((pos, tokenIndex) => {
          let x, y;

          if (pos === -1) {
            const homePos = HOME_POSITIONS[idx === 0 ? 'player1' : 'player2'][tokenIndex];
            x = homePos.x;
            y = homePos.y;
          } else if (pos >= 0 && pos < PATH.length) {
            x = PATH[pos].x;
            y = PATH[pos].y;
          } else {
            x = -100;
            y = -100;
          }

          return (
            <Token
              key={`${pId}-${tokenIndex}`}
              x={x}
              y={y}
              color={color}
              isActive={pId === playerId && dice !== null}
              onClick={() => pId === playerId && handleTokenClick(tokenIndex)}
            />
          );
        });
      })}
    </div>
  );
}
