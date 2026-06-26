// src/routes/itineraries.js
const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// POST /api/itineraries - Save a generated itinerary to the database
router.post('/', async (req, res) => {
  try {
    const { title, days, budget, items } = req.body;
    
    if (!title || !days || !budget || !items || !Array.isArray(items)) {
      return res.status(400).json({ 
        message: "Invalid payload format. title, days, budget, and items array are required." 
      });
    }

    // Create the Itinerary and associated ItineraryAttraction relational entries in one transaction
    const savedItinerary = await prisma.itinerary.create({
      data: {
        title,
        days: parseInt(days),
        budget: parseFloat(budget),
        attractions: {
          create: items.map(item => ({
            attractionId: parseInt(item.attractionId),
            dayNumber: parseInt(item.dayNumber)
          }))
        }
      },
      include: {
        attractions: {
          include: {
            attraction: {
              include: { state: true }
            }
          }
        }
      }
    });

    res.status(201).json(savedItinerary);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/itineraries - Fetch all saved itineraries
router.get('/', async (req, res) => {
  try {
    const itineraries = await prisma.itinerary.findMany({
      include: {
        attractions: {
          include: {
            attraction: {
              include: { state: true }
            }
          },
          orderBy: { dayNumber: 'asc' }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
    res.json(itineraries);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/itineraries/:id - Fetch details of a single saved itinerary
router.get('/:id', async (req, res) => {
  try {
    const itinerary = await prisma.itinerary.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        attractions: {
          include: {
            attraction: {
              include: { state: true }
            }
          },
          orderBy: { dayNumber: 'asc' }
        }
      }
    });
    
    if (!itinerary) {
      return res.status(404).json({ message: "Itinerary not found." });
    }
    
    res.json(itinerary);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE /api/itineraries/:id - Delete a saved itinerary
router.delete('/:id', async (req, res) => {
  try {
    await prisma.itinerary.delete({
      where: { id: parseInt(req.params.id) }
    });
    res.json({ message: "Itinerary deleted successfully." });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
