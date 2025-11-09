// src/api/socket.js
import { io } from 'socket.io-client';

let socket;

export function connectSocket() {
  if (!socket) {
    const base = (process.env.REACT_APP_API_URL || 'http://localhost:4000/api/v1').replace('/api/v1','');
    socket = io(base, { transports: ['websocket'] });
  }
  return socket;
}

export function joinUserRoom(userId) {
  if (!socket) return;
  socket.emit('join', userId);
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}

export default socket;