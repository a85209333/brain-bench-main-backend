const mongoose = require("mongoose");

const sessionSchema = new mongoose.Schema({
  sessionId: { type: String, required: true, unique: true },
  lang: { type: String, enum: ["en", "hi"], default: "en" },
  questions: [{ type: mongoose.Schema.Types.ObjectId, ref: "Question" }],
  answers: { type: Map, of: Number, default: {} },
  score: { type: Number, default: 0 },
  submitted: { type: Boolean, default: false },
  tabSwitches: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  candidateName: String,
  candidateEmail: String,
});

module.exports = mongoose.model("Session", sessionSchema);
