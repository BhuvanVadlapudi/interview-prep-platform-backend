const mongoose = require("mongoose");

// This tells MongoDB what a User looks like
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true,
      unique: true
    },
    password: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

console.log("User model Ready");
// Creates "users" collection automatically
module.exports = mongoose.model("User", userSchema);
