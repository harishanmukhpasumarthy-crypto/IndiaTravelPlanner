// src/app.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = express();
const PORT = process.env.PORT || 5000;

// Import route handlers
const statesRouter = require('./routes/states');
const attractionsRouter = require('./routes/attractions');
const plannerRouter = require('./routes/planner');
const itinerariesRouter = require('./routes/itineraries');

// Enable CORS so the React frontend running on another port can make requests
app.use(cors());

// Parse JSON request bodies
app.use(express.json());

// Mount route handlers
app.use('/api/states', statesRouter);
app.use('/api/attractions', attractionsRouter);
app.use('/api/planner', plannerRouter);
app.use('/api/itineraries', itinerariesRouter);

// Basic route to ensure the server works
app.get('/', (req, res) => {
  res.send('Welcome to the India Travel Planner API');
});

// Health check endpoint verifying backend and database status
app.get('/api/health', async (req, res) => {
  try {
    // Attempt a basic read query to confirm DB connectivity
    const stateCount = await prisma.state.count();
    res.json({
      status: 'healthy',
      timestamp: new Date(),
      database: {
        connected: true,
        statesCount: stateCount
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'unhealthy',
      timestamp: new Date(),
      database: {
        connected: false,
        error: error.message
      }
    });
  }
});

// Start listening for traffic
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
