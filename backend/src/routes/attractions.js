// src/routes/attractions.js
const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// GET /api/attractions/featured - Fetch featured attractions (limit 6)
router.get('/featured', async (req, res) => {
  try {
    const featured = await prisma.attraction.findMany({
      take: 6,
      include: { state: true }
    });
    res.json(featured);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/attractions - Fetch attractions with optional search, state, and category filtering
router.get('/', async (req, res) => {
  try {
    const { stateId, category, search } = req.query;
    const where = {};

    if (stateId) {
      where.stateId = parseInt(stateId);
    }
    if (category) {
      where.category = category;
    }
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } }
      ];
    }

    const attractions = await prisma.attraction.findMany({
      where,
      include: { state: true },
      orderBy: { name: 'asc' }
    });
    res.json(attractions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/attractions/:id - Fetch details of a single attraction
router.get('/:id', async (req, res) => {
  try {
    const attraction = await prisma.attraction.findUnique({
      where: { id: parseInt(req.params.id) },
      include: { state: true }
    });
    if (!attraction) {
      return res.status(404).json({ message: 'Attraction not found' });
    }
    res.json(attraction);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
