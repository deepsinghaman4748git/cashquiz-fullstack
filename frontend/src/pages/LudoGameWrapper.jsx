
import React from 'react';
import { useParams } from 'react-router-dom';
import LudoGame from '../components/LudoGame';

export default function LudoGameWrapper() {
  const { matchId } = useParams();
  const user = JSON.parse(localStorage.getItem('user')) || { _id: 'test-user' }; // fallback for demo

  return <LudoGame matchId={matchId} user={user} />;
}
