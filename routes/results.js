const express = require("express");
const auth = require("../middleware/auth");
const MockResult = require("../models/MockResult");

const router = express.Router();

/**
 * GET /api/results/recent
 * List recent mock attempts (same as GET /api/results but easier for frontend)
 */
router.get("/recent", auth, async (req, res) => {
  try {
    const recent = await MockResult.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .limit(10);

    // Return plain array for easy frontend mapping
    res.json(recent);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * GET /api/results
 * List recent mock attempts
 */
router.get("/", auth, async (req, res) => {
  try {
    const results = await MockResult.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({ results });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * GET /api/results/summary
 * Overall + category analytics
 */
router.get("/summary", auth, async (req, res) => {
  try {
    const results = await MockResult.find({ user: req.user.id });

    if (results.length === 0) {
      return res.json({
        totalMocks: 0,
        avgPercent: 0,
        bestPercent: 0,
        byCategory: []
      });
    }

    let totalMocks = results.length;
    let sumPercent = 0;
    let bestPercent = 0;

    const categoryMap = {};

    results.forEach(r => {
      const percent = Math.round((r.score / r.totalQuestions) * 100);
      sumPercent += percent;
      if (percent > bestPercent) bestPercent = percent;

      if (!categoryMap[r.category]) {
        categoryMap[r.category] = { sum: 0, count: 0 };
      }
      categoryMap[r.category].sum += percent;
      categoryMap[r.category].count += 1;
    });

    const byCategory = Object.keys(categoryMap).map(cat => ({
      category: cat,
      avgPercent: Math.round(categoryMap[cat].sum / categoryMap[cat].count),
      attempts: categoryMap[cat].count
    }));

    res.json({
      totalMocks,
      avgPercent: Math.round(sumPercent / totalMocks),
      bestPercent,
      byCategory
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
