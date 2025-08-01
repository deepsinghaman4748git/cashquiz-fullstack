import React, { useEffect, useState } from 'react';
import io from 'socket.io-client';
import LudoBoard from '../components/LudoBoard';

const socket = io('http://localhost:5000');

export default function Ludo() {
  const [roomId, setRoomId] = useState('');
  const [matchId, setMatchId] = useState('');
  const [dice, setDice] = useState(null);
  const [players, setPlayers] = useState([]);
  const [userId, setUserId] = useState('');
  const [winnerId, setWinnerId] = useState('');
  const [gameState, setGameState] = useState(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user?._id) {
      setUserId(user._id);
      socket.emit('joinLudo', { userId: user._id });
    }

    socket.on('startGame', ({ roomId, matchId, players }) => {
      setRoomId(roomId);
      setMatchId(matchId);
      setPlayers(players);
      setGameState({
        pieces: {
          [players[0]]: [-1, -1, -1, -1],
          [players[1]]: [-1, -1, -1, -1],
        },
        turnIndex: 0,
        diceValue: null,
        status: 'ongoing',
      });
      setWinnerId('');
      setDice(null);
    });

    socket.on('diceRolled', ({ playerId, diceValue }) => {
      setDice(diceValue);
      console.log(`${playerId} rolled dice: ${diceValue}`);
    });

    socket.on('gameStateUpdated', (updatedGameState) => {
      setGameState(updatedGameState);
    });

    socket.on('matchCompleted', ({ winnerId }) => {
      setWinnerId(winnerId);
      setDice(null);
    });

    return () => {
      socket.off('startGame');
      socket.off('diceRolled');
      socket.off('gameStateUpdated');
      socket.off('matchCompleted');
      socket.disconnect();
    };
  }, []);

  // Check if token can move according to rules
  const canMove = (pos, diceValue) => {
    if (pos === -1 && diceValue === 6) return true; // from home only if dice=6
    if (pos >= 0 && pos + diceValue < 52) return true; // normal path move
    return false;
  };

  // Move token logic + kill + turn update
  const moveToken = (tokenIndex) => {
    if (!gameState || winnerId) return;

    if (players[gameState.turnIndex] !== userId) return; // Not your turn
    if (dice === null) return;

    const currentPlayerId = players[gameState.turnIndex];
    const opponentId = players[(gameState.turnIndex + 1) % 2];

    const positions = [...gameState.pieces[currentPlayerId]];

    if (!canMove(positions[tokenIndex], dice)) {
      alert('Cannot move this token!');
      return;
    }

    // Calculate new position
    let newPos = positions[tokenIndex];
    if (newPos === -1) newPos = 0; // from home to start
    else newPos += dice;

    // Check kill: if newPos matches any opponent token pos, send opponent token to home (-1)
    const opponentPositions = [...gameState.pieces[opponentId]];
    opponentPositions.forEach((oppPos, i) => {
      if (oppPos === newPos) {
        opponentPositions[i] = -1;
        alert('You killed opponent token!');
      }
    });

    // Update positions
    positions[tokenIndex] = newPos;

    // Update game state
    const newGameState = {
      ...gameState,
      pieces: {
        ...gameState.pieces,
        [currentPlayerId]: positions,
        [opponentId]: opponentPositions,
      },
      diceValue: null,
    };

    // Check win: if all tokens >= 51 (finish line)
    const isWinner = positions.every(pos => pos >= 51);
    if (isWinner) {
      newGameState.status = 'completed';
      socket.emit('matchResult', { matchId, winnerId: currentPlayerId });
      setWinnerId(currentPlayerId);
    } else {
      // Change turn if dice != 6
      if (dice !== 6) newGameState.turnIndex = (gameState.turnIndex + 1) % 2;
    }

    setGameState(newGameState);
    socket.emit('updateGameState', { matchId, gameState: newGameState });
    setDice(null);
  };

  const rollDice = () => {
    if (!roomId || !userId || winnerId) return;
    if (players[gameState.turnIndex] !== userId) {
      alert("It's not your turn");
      return;
    }
    socket.emit('rollDice', { matchId, playerId: userId });
  };

  return (
    <div className="p-6 text-center">
      <h1 className="text-3xl font-bold mb-4">🎲 Ludo Game</h1>

      {roomId ? <p>Room ID: {roomId}</p> : <p>Waiting for player...</p>}

      <p className="mb-2">
        Players: {players.map((p, i) => (
          <span key={p} className={players[gameState?.turnIndex] === p ? 'font-bold' : ''}>
            {p.slice(0, 6)}{i !== players.length - 1 ? ' vs ' : ''}
          </span>
        ))}
      </p>

      <p className="mb-4 text-xl">Dice: {dice ?? '-'}</p>

      {winnerId ? (
        <p className="text-2xl font-bold text-green-700">
          🏆 Winner: {winnerId === userId ? 'You' : winnerId.slice(0, 6)}
        </p>
      ) : (
        <>
          <button
            className="px-6 py-2 mr-4 bg-blue-600 text-white rounded"
            onClick={rollDice}
            disabled={dice !== null}
          >
            Roll Dice
          </button>

          <p>Click a token to move</p>
        </>
      )}

      {gameState && (
        <LudoBoard
          gameState={gameState}
          playerId={userId}
          players={players}
          onTokenClick={moveToken}
        />
      )}
    </div>
  );
}
