import { useEffect, useRef } from 'react';
import { io } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function useLudoSocket(userId, onEvents = {}) {
  const socketRef = useRef(null);

  useEffect(() => {
    if (!userId) return;

    // Connect
    socketRef.current = io(SOCKET_URL);

    // Join Ludo match (auto matchmaking)
    socketRef.current.emit('joinLudo', { userId });

    // Setup listeners
    Object.entries(onEvents).forEach(([event, handler]) => {
      socketRef.current.on(event, handler);
    });

    return () => {
      Object.keys(onEvents).forEach(event => {
        socketRef.current.off(event);
      });
      socketRef.current.disconnect();
    };
  }, [userId]);

  // Emit event
  const emit = (event, data) => {
    socketRef.current?.emit(event, data);
  };

  return emit;
}
