const express = require("express");
const auth = require("../middleware/auth");
const Question = require("../models/Question");
const MockResult = require("../models/MockResult");

const router = express.Router();

/**
 * GET /api/mock/start
 * Optional query params:
 * category, difficulty, count
 *
 * Examples:
 * /api/mock/start
 * /api/mock/start?category=JavaScript
 * /api/mock/start?difficulty=Easy
 * /api/mock/start?category=JavaScript&difficulty=Easy
 * /api/mock/start?category=JavaScript&count=5
 */
router.get("/start", auth, async (req, res) => {
  try {
    const { category, difficulty, count } = req.query;

    // Build filter dynamically
    const filter = {};
    if (category) filter.category = category;
    if (difficulty) {
      const diffs = difficulty.split(",").map((d) => d.trim());
      filter.difficulty = { $in: diffs };
    }
    let questions;

    // CASE 1: RANDOM questions when count is provided
    if (count) {
      questions = await Question.aggregate([
        { $match: filter },
        { $sample: { size: Number(count) } },
        { $project: { correctIndex: 0 } }, // hide answer
      ]);
    }
    // CASE 2: ALL matching questions when count is NOT provided
    else {
      questions = await Question.find(filter).select("-correctIndex");
    }

    if (!questions || questions.length === 0) {
      return res.status(404).json({ message: "No questions found" });
    }

    res.json({ questions });
  } catch (err) {
    console.error("Mock start error:", err);
    res.status(500).json({ message: err.message });
  }
});

/**
 * POST /api/mock/submit
 * body:
 * {
 *   category,
 *   difficulty,
 *   questionIds: [],
 *   answers: []
 * }
 */
router.post("/submit", auth, async (req, res) => {
  try {
    const { category, difficulty, questionIds, answers } = req.body;

    // Basic validation
    if (!Array.isArray(questionIds) || !Array.isArray(answers)) {
      return res.status(400).json({ message: "Invalid submission data" });
    }

    if (questionIds.length !== answers.length) {
      return res.status(400).json({ message: "Answers count mismatch" });
    }

    // Fetch questions
    const questions = await Question.find({
      _id: { $in: questionIds },
    });

    if (questions.length !== questionIds.length) {
      return res.status(400).json({ message: "Invalid question IDs" });
    }

    // Calculate score
    let score = 0;
    questions.forEach((q, index) => {
      if (q.correctIndex === answers[index]) {
        score++;
      }
    });

    // Save result
    await MockResult.create({
      user: req.user.id,
      category,
      difficulty,
      totalQuestions: questionIds.length,
      score,
    });

    res.json({
      message: "Mock submitted",
      score,
      total: questionIds.length,
    });
  } catch (err) {
    console.error("Mock submit error:", err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
