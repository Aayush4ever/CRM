const { Server } = require('socket.io');

let io;

function connectSockets(server) {
  io = new Server(server, {
    cors: { origin: '*' },
  });

  io.on('connection', (socket) => {
    console.log('Client connected', socket.id);

    // allow client to join rooms by user id
    socket.on('join', (room) => {
      socket.join(room);
    });

    socket.on('disconnect', () => {
      console.log('Client disconnected', socket.id);
    });
  });

  return io;
}

function emitToUser(userId, event, payload) {
  if (!io) return;
  io.to(userId).emit(event, payload);
}

module.exports = connectSockets;
module.exports.emitToUser = emitToUser;