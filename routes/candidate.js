const express = require("express");
const router = express.Router();
const {
  registerCandidate,
  getCandidateById,
} = require("../controllers/candidateController");
router.post("/register", registerCandidate);
router.get("/:id", getCandidateById);

module.exports = router;
