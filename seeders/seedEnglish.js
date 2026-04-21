require("dotenv").config();
const mongoose = require("mongoose");
const Question = require("../models/Question");

const questions = [
  {
    question:
      "A train travels 60 km in 1 hour. How long will it take to travel 210 km?",
    options: ["2.5 hours", "3 hours", "3.5 hours", "4 hours"],
    correctAnswer: 2,
    category: "Speed & Distance",
    lang: "en",
  },
  {
    question:
      "If 6 workers can complete a job in 12 days, how many days will 9 workers take?",
    options: ["6 days", "8 days", "9 days", "10 days"],
    correctAnswer: 1,
    category: "Work & Time",
    lang: "en",
  },
  {
    question: "What is 15% of 480?",
    options: ["60", "66", "72", "78"],
    correctAnswer: 2,
    category: "Percentage",
    lang: "en",
  },
  {
    question:
      "A shopkeeper buys an item for ₹400 and sells it for ₹500. What is the profit percentage?",
    options: ["20%", "25%", "30%", "15%"],
    correctAnswer: 1,
    category: "Profit & Loss",
    lang: "en",
  },
  {
    question:
      "The ratio of boys to girls in a class is 3:2. If there are 30 boys, how many girls are there?",
    options: ["15", "18", "20", "25"],
    correctAnswer: 2,
    category: "Ratio & Proportion",
    lang: "en",
  },
  {
    question: "Find the next number in the series: 2, 6, 12, 20, 30, ?",
    options: ["40", "42", "44", "46"],
    correctAnswer: 1,
    category: "Number Series",
    lang: "en",
  },
  {
    question: "Simple interest on ₹5000 at 8% per annum for 3 years is?",
    options: ["₹1000", "₹1200", "₹1500", "₹1800"],
    correctAnswer: 1,
    category: "Simple Interest",
    lang: "en",
  },
  {
    question:
      "A pipe fills a tank in 4 hours. Another pipe empties it in 6 hours. If both are open, how long to fill the tank?",
    options: ["8 hours", "10 hours", "12 hours", "14 hours"],
    correctAnswer: 2,
    category: "Pipes & Cisterns",
    lang: "en",
  },
  {
    question: "If A = 1, B = 2, ..., Z = 26, what is the value of 'CAB'?",
    options: ["6", "7", "8", "9"],
    correctAnswer: 0,
    category: "Coding & Decoding",
    lang: "en",
  },
  {
    question:
      "Two numbers are in ratio 4:5. Their LCM is 80. Find the numbers.",
    options: ["8 and 10", "12 and 15", "16 and 20", "20 and 25"],
    correctAnswer: 2,
    category: "LCM & HCF",
    lang: "en",
  },
  {
    question:
      "A car covers 1/3 of a journey at 30 km/h, 1/3 at 60 km/h, and rest at 90 km/h. Average speed?",
    options: ["45 km/h", "49 km/h", "54 km/h", "60 km/h"],
    correctAnswer: 1,
    category: "Average Speed",
    lang: "en",
  },
  {
    question: "Which number is missing? 1, 4, 9, 16, ?, 36",
    options: ["20", "24", "25", "28"],
    correctAnswer: 2,
    category: "Number Series",
    lang: "en",
  },
  {
    question: "If APPLE is coded as BQQMF, how is MANGO coded?",
    options: ["NBOHI", "NBOHP", "NCOHI", "LZMFN"],
    correctAnswer: 1,
    category: "Coding & Decoding",
    lang: "en",
  },
  {
    question: "Compound interest on ₹10000 at 10% per annum for 2 years?",
    options: ["₹2000", "₹2100", "₹2200", "₹2500"],
    correctAnswer: 1,
    category: "Compound Interest",
    lang: "en",
  },
  {
    question:
      "A man walks 5 km North, turns right and walks 3 km, then turns right and walks 5 km. How far is he from start?",
    options: ["1 km", "2 km", "3 km", "5 km"],
    correctAnswer: 2,
    category: "Direction Sense",
    lang: "en",
  },
  {
    question:
      "Average of 5 numbers is 40. If one number is excluded, average becomes 35. What is the excluded number?",
    options: ["55", "60", "65", "70"],
    correctAnswer: 1,
    category: "Averages",
    lang: "en",
  },
  {
    question:
      "In a 100m race, A beats B by 10m and B beats C by 10m. By how much does A beat C?",
    options: ["18m", "19m", "20m", "21m"],
    correctAnswer: 1,
    category: "Races & Games",
    lang: "en",
  },
  {
    question: "If 20% of a number is 80, what is 35% of that number?",
    options: ["120", "130", "140", "150"],
    correctAnswer: 2,
    category: "Percentage",
    lang: "en",
  },
  {
    question: "Find the odd one out: 121, 144, 169, 196, 225, 250",
    options: ["196", "225", "250", "169"],
    correctAnswer: 2,
    category: "Odd One Out",
    lang: "en",
  },
  {
    question:
      "A boat goes 12 km upstream in 4 hours and 12 km downstream in 3 hours. Speed of stream?",
    options: ["0.5 km/h", "1 km/h", "1.5 km/h", "2 km/h"],
    correctAnswer: 1,
    category: "Boats & Streams",
    lang: "en",
  },
  {
    question: "How many ways can 4 people sit in a row of 4 chairs?",
    options: ["12", "16", "24", "32"],
    correctAnswer: 2,
    category: "Permutation & Combination",
    lang: "en",
  },
  {
    question: "What comes next: AZ, BY, CX, DW, ?",
    options: ["EV", "EU", "FV", "EW"],
    correctAnswer: 0,
    category: "Alphabet Series",
    lang: "en",
  },
  {
    question:
      "A discount of 20% is given on an item of ₹1500. What is the selling price?",
    options: ["₹1100", "₹1200", "₹1250", "₹1300"],
    correctAnswer: 1,
    category: "Profit & Loss",
    lang: "en",
  },
  {
    question: "If today is Monday, what day will it be after 100 days?",
    options: ["Monday", "Tuesday", "Wednesday", "Thursday"],
    correctAnswer: 2,
    category: "Calendar",
    lang: "en",
  },
  {
    question: "Two dice are thrown. Probability of getting a sum of 8?",
    options: ["4/36", "5/36", "6/36", "7/36"],
    correctAnswer: 1,
    category: "Probability",
    lang: "en",
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, { dbName: "brainbench" });
    console.log("MongoDB connected");

    await Question.deleteMany({ lang: "en" });
    console.log("Old English questions deleted");

    await Question.insertMany(questions);
    console.log("25 English questions inserted successfully!");

    process.exit(0);
  } catch (err) {
    console.error("Error:", err.message);
    process.exit(1);
  }
};

seedDB();
