const express = require("express");
const Question = require("../models/Question");
const auth = require("../middleware/auth");

const router = express.Router();

// CREATE question
router.post("/", auth, async (req, res) => {
  try {
    const { title, code, category, difficulty, options, correctIndex } =
      req.body;

    if (!title) return res.status(400).json({ message: "Title required" });

    const question = await Question.create({
      title,
      code,
      category,
      difficulty,
      options,
      correctIndex,
    });

    res.status(201).json(question);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET all questions
// router.get("/", auth, async (req, res) => {
//   try {
//     const questions = await Question.find();
//     res.json(questions);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// GET questions (with optional filters)
router.get("/", auth, async (req, res) => {
  try {
    const { category, difficulty } = req.query;

    const filter = {};
    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;

    const questions = await Question.find(filter);
    res.json(questions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// DELETE question by id
router.delete("/:id", auth, async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Question.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: "Question not found" });
    }

    res.json({ message: "Question deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE ALL questions (dangerous - dev use only)
router.delete("/", auth, async (req, res) => {
  try {
    await Question.deleteMany({});
    res.json({ message: "All questions deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


module.exports = router;
