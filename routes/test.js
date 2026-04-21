const express = require("express");
const router = express.Router();
const {
  startTest,
  submitTest,
  getResult,
  recordTabSwitch,
  getAllQuestionsWithAnswers,
  updateQuestion,
  deleteQuestion,
  addNewQuestion,
  getAllResults,
  sendResultEmail,
  updateScore,
} = require("../controllers/testController");
const adminAuth = require("../middleware/adminAuth");
const { login } = require("../controllers/adminController");

router.get("/start-test", startTest);
router.post("/submit-test", submitTest);
router.get("/result/:sessionId", getResult);
router.post("/tab-switch", recordTabSwitch);

// ADMIN PANEL
router.post("/admin/login", login);

router.get("/admin/questions", adminAuth, getAllQuestionsWithAnswers);
router.put("/admin/questions/:id", adminAuth, updateQuestion);
router.delete("/admin/questions/:id", adminAuth, deleteQuestion);
router.post("/admin/questions", adminAuth, addNewQuestion);
router.get("/admin/results", adminAuth, getAllResults);
router.post("/admin/send-result", adminAuth, sendResultEmail);
router.post("/admin/update-score", adminAuth, updateScore);
module.exports = router;
