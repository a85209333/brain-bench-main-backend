const { v4: uuidv4 } = require("uuid");
const Session = require("../models/Session.js");
const Question = require("../models/Question.js");
const { Resend } = require("resend");
const resultEmailTemplate = require("../templates/resultEmail.js");

exports.startTest = async (req, res) => {
  try {
    const lang = req.query.lang === "hi" ? "hi" : "en";
    const { candidateEmail, candidateName } = req.query;

    const existingSession = await Session.findOne({
      candidateEmail,
      submitted: true,
    });

    if (existingSession) {
      return res.status(409).json({
        code: "ALREADY_ATTEMPTED",
        message: "You have already completed the test",
      });
    }

    const questions = await Question.aggregate([
      { $match: { lang } },
      { $sample: { size: 25 } },
    ]);

    if (questions.length === 0) {
      return res.status(400).json({ message: "No questions found" });
    }

    const sessionId = uuidv4();

    const session = await Session.create({
      sessionId: sessionId,
      candidateEmail,
      candidateName,
      lang,
      questions: questions.map((q) => q._id),
      submitted: false,
      tabSwitches: 0,
    });

    await session.save();

    const sanitized = questions.map(({ _id, question, options, category }) => ({
      _id,
      question,
      options,
      category,
    }));

    res.json({ sessionId, questions: sanitized, totalTime: 750, lang });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.submitTest = async (req, res) => {
  try {
    const { sessionId, answers } = req.body;

    const session = await Session.findOne({ sessionId }).populate("questions");

    if (!session) {
      return res.status(404).json({ message: "Session not found" });
    }

    if (session.submitted) {
      return res.status(409).json({
        code: "ALREADY_ATTEMPTED",
        message: "Test already submitted",
      });
    }

    const alreadySubmitted = await Session.findOne({
      candidateEmail: session.candidateEmail,
      submitted: true,
    });

    if (alreadySubmitted) {
      return res.status(409).json({
        code: "ALREADY_ATTEMPTED",
        message:
          "You have already attempted the test. Multiple attempts are not allowed.",
      });
    }

    let score = 0;

    for (const question of session.questions) {
      const selected = answers?.[question._id.toString()];
      if (selected === question.correctAnswer) {
        score++;
      }
    }

    session.answers = answers;
    session.score = score;
    session.submitted = true;
    session.resultStatus = "PENDING";

    await session.save();

    res.json({
      message:
        "Test submitted successfully. Result will be shared within 24 hours.",
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getResult = async (req, res) => {
  try {
    const session = await Session.findOne({ sessionId: req.params.sessionId });
    if (!session) return res.status(404).json({ message: "Session not found" });
    if (!session.submitted)
      return res.status(400).json({ message: "Test not submitted yet" });

    res.json({
      score: session.score,
      total: session.questions.length,
      percentage: ((session.score / session.questions.length) * 100).toFixed(1),
      passed: session.score >= 13,
      tabSwitches: session.tabSwitches,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.recordTabSwitch = async (req, res) => {
  try {
    const { sessionId } = req.body;

    if (!sessionId) {
      return res.status(400).json({ message: "SessionId required" });
    }

    const session = await Session.findOne({ sessionId });

    if (!session || session.submitted) {
      return res.status(400).json({ message: "Invalid session" });
    }

    session.tabSwitches = (session.tabSwitches || 0) + 1;

    await session.save();

    if (session.tabSwitches >= 3) {
      return res.json({ autoSubmit: true, message: "Too many tab switches" });
    }

    res.json({ autoSubmit: false, tabSwitches: session.tabSwitches });
  } catch (err) {
    console.error("TAB SWITCH ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

exports.getAllQuestionsWithAnswers = async (req, res) => {
  try {
    const lang = req.query.lang;

    const filter = lang ? { lang } : {};

    const questions = await Question.find(filter).select(
      "_id question options correctAnswer category lang",
    );

    if (!questions.length) {
      return res.status(404).json({ message: "No questions found" });
    }

    res.json({
      total: questions.length,
      questions,
    });
  } catch (err) {
    console.error("GET ALL QUESTIONS ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

exports.updateQuestion = async (req, res) => {
  try {
    const { id } = req.params;
    const { question, options, correctAnswer, category, lang } = req.body;

    const updated = await Question.findByIdAndUpdate(
      id,
      {
        question,
        options,
        correctAnswer,
        category,
        lang,
      },
      { new: true, runValidators: true },
    );

    if (!updated) {
      return res.status(404).json({ message: "Question not found" });
    }

    res.json({
      message: "Question updated successfully",
      question: updated,
    });
  } catch (err) {
    console.error("UPDATE ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

exports.deleteQuestion = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Question.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: "Question not found" });
    }

    res.json({ message: "Question deleted successfully" });
  } catch (err) {
    console.error("DELETE ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

exports.addNewQuestion = async (req, res) => {
  try {
    const { question, options, correctAnswer, category, lang } = req.body;

    if (!question || !options || options.length !== 4) {
      return res.status(400).json({
        message: "Question and 4 options are required",
      });
    }

    if (correctAnswer < 0 || correctAnswer > 3) {
      return res.status(400).json({
        message: "Correct answer index must be between 0-3",
      });
    }

    const newQuestion = await Question.create({
      question,
      options,
      correctAnswer,
      category,
      lang,
    });

    res.status(201).json({
      message: "Question added successfully",
      question: newQuestion,
    });
  } catch (error) {
    console.error("CREATE ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

exports.sendResultEmail = async (req, res) => {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { sessionId } = req.body;

    const session = await Session.findOne({ sessionId }).populate("questions");

    if (!session) {
      return res.status(404).json({ message: "Not found" });
    }

    const total = session.questions.length;
    const percentage = ((session.score / total) * 100).toFixed(1);
    const passed = session.score >= 13;

    const { subject, text, html } = resultEmailTemplate({
      candidateName: session.candidateName,
      score: session.score,
      total,
      percentage,
      passed,
      tabSwitches: session.tabSwitches,
    });

    await resend.emails.send({
      from: "BrainBench <onboarding@resend.dev>",
      to: session.candidateEmail,
      subject,
      text,
      html,
    });

    session.resultStatus = "SENT";
    await session.save();

    res.json({
      message: "Result sent successfully",
      resultStatus: session.resultStatus,
      sessionId: session.sessionId,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllResults = async (req, res) => {
  try {
    const sessions = await Session.find({ submitted: true })
      .populate("questions", "_id")
      .select(
        "sessionId candidateName candidateEmail score questions resultStatus tabSwitches",
      );

    res.json(sessions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateScore = async (req, res) => {
  try {
    const { sessionId, score } = req.body;

    const session = await Session.findOne({ sessionId }).populate("questions");

    if (!session) {
      return res.status(404).json({ message: "Session not found" });
    }

    const total = session.questions.length;

    if (score < 0 || score > total) {
      return res.status(400).json({
        message: `Score must be between 0 and ${total}`,
      });
    }

    session.score = score;
    await session.save();

    const percentage = ((score / total) * 100).toFixed(1);

    res.json({
      message: "Score updated successfully",
      score: session.score,
      total,
      percentage,
      passed: score >= 13,
    });
  } catch (err) {
    console.error("UPDATE SCORE ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};
