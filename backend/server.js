require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/requests', require('./routes/requests'));
app.use('/api/users', require('./routes/users'));

// Basic health check route
app.get('/', (req, res) => res.send('MotoGuard API Running...'));

// Socket.io logic
io.on('connection', (socket) => {
  console.log('Socket Connected:', socket.id);

  socket.on('join_room', (roomId) => {
    socket.join(roomId);
    console.log(`Socket ${socket.id} joined room ${roomId}`);
  });

  socket.on('send_sos', (data) => {
    console.log('SOS Received:', data);
    io.emit('receive_sos', data);
  });

  socket.on('request_accepted', (data) => {
    console.log('Server routing acceptance to:', data.userId);
    io.to(data.userId).emit('request_accepted', data);
  });
});

// --- Connect to MongoDB, then start server ---
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    console.log('🚀 DB Connection Attempt Started...');

    await mongoose.connect(process.env.MONGO_URI);

    console.log('✅✅ MONGODB CONNECTED SUCCESSFULLY ✅✅');

    server.listen(PORT, () => {
      console.log(`⚡ Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error('❌ MongoDB Connection Failed:', err.message);
    process.exit(1);
  }
};

startServer();
