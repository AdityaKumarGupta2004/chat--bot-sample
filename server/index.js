// require('dotenv').config();
const express = require('express');
const cors = require('cors');
const chatRoutes = require('./routes/chat');

const app = express();
const port = process.env.PORT || 5000;

const timestamp = () => new Date().toISOString();

app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${timestamp()}] [REQUEST] ${req.method} ${req.path}`);
  next();
});

app.use('/v1', chatRoutes);

app.get('/v1/health', (req, res) => {
  console.log(`[${timestamp()}] [HEALTH] Check successful`);
  res.json({ status: 'ok', service: 'voice-support-bot-server', timestamp: timestamp() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(`[${timestamp()}] [ERROR] ${err.message}`);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(port, () => {
  console.log(`\n[${timestamp()}] ========================================`);
  console.log(`[${timestamp()}] Voice Support Bot Server Started`);
  console.log(`[${timestamp()}] Running on: http://localhost:${port}`);
  console.log(`[${timestamp()}] Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`[${timestamp()}] ========================================\n`);
});
