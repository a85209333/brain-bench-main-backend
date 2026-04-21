const Candidate = require("../models/Candidate");

exports.registerCandidate = async (req, res, next) => {
  try {
    const { name, email, phone } = req.body;

    const errors = [];
    if (!name || name.trim().length < 2)
      errors.push({
        field: "name",
        message: "Name must be at least 2 characters",
      });
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errors.push({ field: "email", message: "Invalid email address" });
    if (!phone || !/^[6-9]\d{9}$/.test(phone))
      errors.push({ field: "phone", message: "Invalid Indian mobile number" });
    if (errors.length > 0)
      return res.status(422).json({ success: false, errors });

    const normalised = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
    };

    const existing = await Candidate.findOne({
      $or: [{ email: normalised.email }, { phone: normalised.phone }],
    });

    if (existing) {
      if (existing.email === normalised.email) {
        return res.status(200).json({
          success: true,
          candidateId: existing._id,
          name: existing.name,
          message: "Welcome back!",
        });
      }

      return res.status(409).json({
        success: false,
        message: "Phone number already registered with another account",
      });
    }

    const candidate = await Candidate.create(normalised);

    return res.status(201).json({
      success: true,
      candidateId: candidate._id.toString(),
      name: candidate.name,
      email: candidate.email,
      phone: candidate.phone,
      message: "Candidate registered successfully",
    });
  } catch (err) {
    next(err);
  }
};

const mongoose = require("mongoose");

exports.getCandidateById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid candidate ID" });
    }

    const candidate = await Candidate.findById(req.params.id).select(
      "name email phone",
    );

    if (!candidate) {
      return res.status(404).json({ message: "Candidate not found" });
    }

    return res.json(candidate);
  } catch (err) {
    next(err);
  }
};
