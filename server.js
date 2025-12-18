require("dotenv").config(); // loads .env file
const express = require("express");
const mongoose = require("mongoose");
const authRoutes = require("./routes/auth");
const cors = require("cors");
const auth = require("./middleware/auth");
const questionRoutes = require("./routes/questions");
const mockRoutes = require("./routes/mock");
const resultsRoutes = require("./routes/results");




const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/questions", questionRoutes);
app.use("/api/mock", mockRoutes);
app.use("/api/results", resultsRoutes);


// connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error", err.message));

// start server
app.listen(3000, () => {
  console.log("✅ Server running");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("✅ Server running on", PORT));

app.get("/api/protected", auth, (req, res) => {
  res.json({ message: "Access granted", userId: req.user.id });
});

//bhuvanmongodb
