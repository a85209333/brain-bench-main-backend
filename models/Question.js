const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctAnswer: { type: Number, required: true },
  category: { type: String, required: true },
  lang: { type: String, enum: ["en", "hi"], default: "en" },
});

module.exports = mongoose.model("Question", questionSchema);
