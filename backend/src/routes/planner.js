// src/routes/planner.js
const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// POST /api/planner/generate - Generates a deterministic day-by-day itinerary
router.post('/generate', async (req, res) => {
  try {
    const { stateId, budget, days, category } = req.body;
    
    if (!stateId || !budget || !days || !category) {
      return res.status(400).json({ 
        message: "Missing required parameters: stateId, budget, days, and category are required." 
      });
    }

    const stateIdParsed = parseInt(stateId);
    const budgetParsed = parseFloat(budget);
    const daysParsed = parseInt(days);

    // 1. Fetch all attractions in the specified state
    const attractions = await prisma.attraction.findMany({
      where: {
        stateId: stateIdParsed
      },
      include: {
        state: true
      }
    });

    if (attractions.length === 0) {
      return res.status(404).json({ message: "No attractions found for this state." });
    }

    // 2. Filter and rank attractions
    // High priority: matches the interest category
    // Secondary priority: fits under budget (sort ascending to find cheap options first)
    const matchedCategory = attractions.filter(a => a.category === category);
    const otherCategories = attractions.filter(a => a.category !== category);

    // Sort both lists by budget ascending to prevent budget overruns
    matchedCategory.sort((a, b) => a.budget - b.budget);
    otherCategories.sort((a, b) => a.budget - b.budget);

    // Combine: preferred category first, then other categories in the state to fill remaining days
    const sortedPool = [...matchedCategory, ...otherCategories];

    // 3. Slice to match requested days
    const selected = sortedPool.slice(0, daysParsed);

    // 4. Map to day-by-day format
    const itineraryDays = selected.map((attr, index) => ({
      dayNumber: index + 1,
      attraction: attr
    }));

    // Calculate total cost
    const estimatedCost = selected.reduce((sum, a) => sum + a.budget, 0);

    res.json({
      title: `Custom Trip to ${selected[0]?.state?.name || 'State'}`,
      days: daysParsed,
      budget: budgetParsed,
      estimatedCost,
      itineraryDays
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
