const express = require('express');
const fs = require('fs').promises;
const fsSync = require('fs');
const path = require('path');
const router = express.Router();
const DATA_PATH = path.join(__dirname, '../../../data/items.json');

// Cache for stats
let cachedStats = null;

// Function to calculate stats
async function calculateStats() {
  try {
    const raw = await fs.readFile(DATA_PATH, 'utf8');
    const items = JSON.parse(raw);
    
    const stats = {
      total: items.length,
      averagePrice: items.reduce((acc, cur) => acc + cur.price, 0) / items.length
    };
    
    return stats;
  } catch (err) {
    throw err;
  }
}

// Initialize cache on startup
calculateStats()
  .then(stats => {
    cachedStats = stats;
    console.log('Stats cache initialized');
  })
  .catch(err => {
    console.error('Error initializing stats cache:', err);
  });

// Watch file for changes and invalidate cache
fsSync.watchFile(DATA_PATH, { interval: 1000 }, async (curr, prev) => {
  if (curr.mtime !== prev.mtime) {
    console.log('Items file changed, invalidating stats cache...');
    cachedStats = null;
    
    // Recalculate stats in background
    try {
      cachedStats = await calculateStats();
      console.log('Stats cache updated');
    } catch (err) {
      console.error('Error updating stats cache:', err);
    }
  }
});

// GET /api/stats
router.get('/', async (req, res, next) => {
  try {
    // Return cached stats if available
    if (cachedStats) {
      return res.json(cachedStats);
    }
    
    // Calculate stats if cache is empty (should only happen on first request or if file changed)
    cachedStats = await calculateStats();
    res.json(cachedStats);
  } catch (err) {
    next(err);
  }
});

module.exports = router;