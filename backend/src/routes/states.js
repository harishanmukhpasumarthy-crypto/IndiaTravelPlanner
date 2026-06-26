// src/routes/states.js
const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// GET /api/states - Fetch all states with their attraction counts
router.get('/', async (req, res) => {
  try {
    const states = await prisma.state.findMany({
      include: {
        _count: {
          select: { attractions: true }
        }
      },
      orderBy: { name: 'asc' }
    });
    res.json(states);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
