const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

io.on('connection', (socket) => {
  console.log(`User Connected: ${socket.id}`);

  socket.on('createPoll', (pollData) => {
    io.emit('newPoll', pollData);
  });

  socket.on('vote', (voteData) => {
    io.emit('voteUpdate', voteData);
  });

  socket.on('disconnect', () => {
    console.log('User Disconnected:', socket.id);
  });
});

app.get('/', (req, res) => {
  res.send('Polling backend is running...');
});

const PORT = 5001;
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
