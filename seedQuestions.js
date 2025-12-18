require("dotenv").config();
const mongoose = require("mongoose");
const Question = require("./models/Question");

const questions = [
  // ================= CSS — HARD / ADVANCED (25) =================
  {
    title: "What is the main downside of !important?",
    category: "CSS",
    difficulty: "Hard",
    options: [
      "Performance issue",
      "Breaks CSS cascade & maintainability",
      "Invalid syntax",
      "Browser incompatibility",
    ],
    correctIndex: 1,
  },
  {
    title: "Which selector is most performant?",
    category: "CSS",
    difficulty: "Hard",
    options: ["*", ".class", "#id", "div > p span"],
    correctIndex: 2,
  },
  {
    title: "What does contain: layout do?",
    category: "CSS",
    difficulty: "Hard",
    options: [
      "Improves layout isolation",
      "Creates grid",
      "Fixes position",
      "Disables overflow",
    ],
    correctIndex: 0,
  },
  {
    title: "What problem does this solve?",
    code: `
* {
  box-sizing: border-box;
}
`,
    category: "CSS",
    difficulty: "Hard",
    options: [
      "Browser bugs",
      "Predictable sizing",
      "Accessibility",
      "Performance",
    ],
    correctIndex: 1,
  },
  {
    title: "Why is will-change risky?",
    category: "CSS",
    difficulty: "Hard",
    options: [
      "Syntax error",
      "High memory usage",
      "Accessibility issue",
      "Layout shift",
    ],
    correctIndex: 1,
  },
  {
    title: "Which property creates a new stacking context?",
    category: "CSS",
    difficulty: "Hard",
    options: ["position", "z-index", "opacity < 1", "display"],
    correctIndex: 2,
  },
  {
    title: "What does this code do?",
    code: `
position: sticky;
top: 0;
`,
    category: "CSS",
    difficulty: "Hard",
    options: [
      "Fixed always",
      "Relative always",
      "Hybrid relative + fixed",
      "Absolute positioning",
    ],
    correctIndex: 2,
  },
  {
    title: "Why avoid deep selector nesting?",
    category: "CSS",
    difficulty: "Hard",
    options: [
      "Performance & maintainability",
      "Invalid CSS",
      "SEO issue",
      "Browser bugs",
    ],
    correctIndex: 0,
  },
  {
    title: "What does pointer-events: none do?",
    category: "CSS",
    difficulty: "Hard",
    options: [
      "Hides element",
      "Disables mouse interaction",
      "Removes focus",
      "Removes element",
    ],
    correctIndex: 1,
  },
  {
    title: "Which layout is best for two-dimensional layouts?",
    category: "CSS",
    difficulty: "Hard",
    options: ["Flexbox", "Grid", "Float", "Positioning"],
    correctIndex: 1,
  },
  {
    title: "What does this do?",
    code: `
minmax(200px, 1fr)
`,
    category: "CSS",
    difficulty: "Hard",
    options: [
      "Fixed width",
      "Responsive grid sizing",
      "Animation",
      "Overflow control",
    ],
    correctIndex: 1,
  },
  {
    title: "Why is using vh units risky on mobile?",
    category: "CSS",
    difficulty: "Hard",
    options: [
      "Slow performance",
      "Browser UI resizing issues",
      "Invalid unit",
      "SEO issue",
    ],
    correctIndex: 1,
  },
  {
    title: "What problem does object-fit solve?",
    category: "CSS",
    difficulty: "Hard",
    options: [
      "Image loading",
      "Image aspect ratio control",
      "Performance",
      "Accessibility",
    ],
    correctIndex: 1,
  },
  {
    title: "Which property prevents layout shift?",
    category: "CSS",
    difficulty: "Hard",
    options: ["aspect-ratio", "object-fit", "overflow", "display"],
    correctIndex: 0,
  },
  {
    title: "What does isolation: isolate do?",
    category: "CSS",
    difficulty: "Hard",
    options: [
      "New stacking context",
      "Hide element",
      "Fix overflow",
      "Disable pointer events",
    ],
    correctIndex: 0,
  },
  {
    title: "What does prefers-reduced-motion target?",
    category: "CSS",
    difficulty: "Hard",
    options: [
      "Low bandwidth users",
      "Accessibility motion preferences",
      "Mobile devices",
      "Dark mode",
    ],
    correctIndex: 1,
  },
  {
    title: "What does this media query do?",
    code: `
@media (prefers-reduced-motion: reduce) {
  animation: none;
}
`,
    category: "CSS",
    difficulty: "Hard",
    options: [
      "Disables animations for all",
      "Accessibility optimization",
      "Mobile optimization",
      "Performance hack",
    ],
    correctIndex: 1,
  },
  {
    title: "Why avoid inline styles?",
    category: "CSS",
    difficulty: "Hard",
    options: [
      "Performance",
      "Specificity & maintainability",
      "Invalid syntax",
      "SEO",
    ],
    correctIndex: 1,
  },
  {
    title: "Which property enables subgrid?",
    category: "CSS",
    difficulty: "Hard",
    options: ["grid-template", "subgrid", "display: subgrid", "grid-area"],
    correctIndex: 2,
  },
  {
    title: "What is CLS?",
    category: "CSS",
    difficulty: "Hard",
    options: [
      "Color Layout System",
      "Cumulative Layout Shift",
      "CSS Loading Speed",
      "Client Layout Sync",
    ],
    correctIndex: 1,
  },
  {
    title: "What causes layout thrashing?",
    category: "CSS",
    difficulty: "Hard",
    options: [
      "Heavy images",
      "Frequent layout reads & writes",
      "Deep selectors",
      "Media queries",
    ],
    correctIndex: 1,
  },
  {
    title: "What does content-visibility do?",
    category: "CSS",
    difficulty: "Hard",
    options: [
      "Hide content",
      "Skip rendering offscreen content",
      "Lazy load images",
      "Reduce opacity",
    ],
    correctIndex: 1,
  },
  {
    title: "Which property improves scrolling performance?",
    category: "CSS",
    difficulty: "Hard",
    options: ["overflow", "will-change", "contain", "content-visibility"],
    correctIndex: 3,
  },
  {
    title: "What is the risk of using 100vh for full screen layouts?",
    category: "CSS",
    difficulty: "Hard",
    options: [
      "Overflow",
      "Mobile browser UI issues",
      "Invalid CSS",
      "SEO penalty",
    ],
    correctIndex: 1,
  },
];

async function run() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Mongo connected");

    // optional: clear old questions (keep OFF if you don’t want delete)
    // await Question.deleteMany({});

    const result = await Question.insertMany(questions);
    console.log("✅ Inserted:", result.length, "questions");

    process.exit(0);
  } catch (err) {
    console.error("❌ Seed error:", err.message);
    process.exit(1);
  }
}

run();
