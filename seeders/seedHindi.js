require("dotenv").config();
const mongoose = require("mongoose");
const Question = require("../models/Question");

const questions = [
  {
    question:
      "एक ट्रेन 1 घंटे में 60 किमी चलती है। 210 किमी चलने में कितना समय लगेगा?",
    options: ["2.5 घंटे", "3 घंटे", "3.5 घंटे", "4 घंटे"],
    correctAnswer: 2,
    category: "चाल और दूरी",
    lang: "hi",
  },
  {
    question:
      "यदि 6 मजदूर एक काम 12 दिन में करते हैं, तो 9 मजदूर वही काम कितने दिन में करेंगे?",
    options: ["6 दिन", "8 दिन", "9 दिन", "10 दिन"],
    correctAnswer: 1,
    category: "काम और समय",
    lang: "hi",
  },
  {
    question: "480 का 15% क्या होगा?",
    options: ["60", "66", "72", "78"],
    correctAnswer: 2,
    category: "प्रतिशत",
    lang: "hi",
  },
  {
    question:
      "एक दुकानदार ₹400 में सामान खरीदकर ₹500 में बेचता है। लाभ प्रतिशत क्या है?",
    options: ["20%", "25%", "30%", "15%"],
    correctAnswer: 1,
    category: "लाभ और हानि",
    lang: "hi",
  },
  {
    question:
      "एक कक्षा में लड़कों और लड़कियों का अनुपात 3:2 है। यदि 30 लड़के हैं, तो लड़कियाँ कितनी हैं?",
    options: ["15", "18", "20", "25"],
    correctAnswer: 2,
    category: "अनुपात और समानुपात",
    lang: "hi",
  },
  {
    question: "श्रृंखला में अगली संख्या ज्ञात करें: 2, 6, 12, 20, 30, ?",
    options: ["40", "42", "44", "46"],
    correctAnswer: 1,
    category: "संख्या श्रृंखला",
    lang: "hi",
  },
  {
    question:
      "₹5000 पर 8% प्रति वर्ष की दर से 3 वर्ष का साधारण ब्याज क्या होगा?",
    options: ["₹1000", "₹1200", "₹1500", "₹1800"],
    correctAnswer: 1,
    category: "साधारण ब्याज",
    lang: "hi",
  },
  {
    question:
      "एक पाइप टंकी को 4 घंटे में भरता है। दूसरा पाइप 6 घंटे में खाली करता है। दोनों खुले हों तो टंकी कितने घंटे में भरेगी?",
    options: ["8 घंटे", "10 घंटे", "12 घंटे", "14 घंटे"],
    correctAnswer: 2,
    category: "नल और टंकी",
    lang: "hi",
  },
  {
    question: "यदि A = 1, B = 2, ..., Z = 26 हो, तो 'CAB' का मान क्या होगा?",
    options: ["6", "7", "8", "9"],
    correctAnswer: 0,
    category: "कोडिंग और डिकोडिंग",
    lang: "hi",
  },
  {
    question:
      "दो संख्याएँ 4:5 के अनुपात में हैं। उनका LCM 80 है। संख्याएँ ज्ञात करें।",
    options: ["8 और 10", "12 और 15", "16 और 20", "20 और 25"],
    correctAnswer: 2,
    category: "LCM और HCF",
    lang: "hi",
  },
  {
    question:
      "एक कार यात्रा का 1/3 भाग 30 किमी/घंटा, 1/3 भाग 60 किमी/घंटा और शेष 90 किमी/घंटा की गति से तय करती है। औसत गति क्या होगी?",
    options: ["45 किमी/घंटा", "49 किमी/घंटा", "54 किमी/घंटा", "60 किमी/घंटा"],
    correctAnswer: 1,
    category: "औसत चाल",
    lang: "hi",
  },
  {
    question: "कौन सी संख्या लुप्त है? 1, 4, 9, 16, ?, 36",
    options: ["20", "24", "25", "28"],
    correctAnswer: 2,
    category: "संख्या श्रृंखला",
    lang: "hi",
  },
  {
    question: "यदि APPLE को BQQMF लिखा जाता है, तो MANGO को कैसे लिखेंगे?",
    options: ["NBOHI", "NBOHP", "NCOHI", "LZMFN"],
    correctAnswer: 1,
    category: "कोडिंग और डिकोडिंग",
    lang: "hi",
  },
  {
    question:
      "₹10000 पर 10% प्रति वर्ष की दर से 2 वर्ष का चक्रवृद्धि ब्याज क्या होगा?",
    options: ["₹2000", "₹2100", "₹2200", "₹2500"],
    correctAnswer: 1,
    category: "चक्रवृद्धि ब्याज",
    lang: "hi",
  },
  {
    question:
      "एक व्यक्ति 5 किमी उत्तर चलता है, फिर दाएँ मुड़कर 3 किमी, फिर दाएँ मुड़कर 5 किमी चलता है। वह प्रारंभिक स्थान से कितनी दूर है?",
    options: ["1 किमी", "2 किमी", "3 किमी", "5 किमी"],
    correctAnswer: 2,
    category: "दिशा ज्ञान",
    lang: "hi",
  },
  {
    question:
      "5 संख्याओं का औसत 40 है। एक संख्या हटाने पर औसत 35 हो जाता है। हटाई गई संख्या क्या है?",
    options: ["55", "60", "65", "70"],
    correctAnswer: 1,
    category: "औसत",
    lang: "hi",
  },
  {
    question:
      "100 मीटर की दौड़ में A, B को 10 मीटर से और B, C को 10 मीटर से हराता है। A, C को कितने मीटर से हराएगा?",
    options: ["18 मीटर", "19 मीटर", "20 मीटर", "21 मीटर"],
    correctAnswer: 1,
    category: "दौड़ और खेल",
    lang: "hi",
  },
  {
    question: "यदि किसी संख्या का 20% = 80 हो, तो उस संख्या का 35% क्या होगा?",
    options: ["120", "130", "140", "150"],
    correctAnswer: 2,
    category: "प्रतिशत",
    lang: "hi",
  },
  {
    question: "विषम पद ज्ञात करें: 121, 144, 169, 196, 225, 250",
    options: ["196", "225", "250", "169"],
    correctAnswer: 2,
    category: "विषम पद",
    lang: "hi",
  },
  {
    question:
      "एक नाव 12 किमी धारा के विपरीत 4 घंटे में और 12 किमी धारा के अनुकूल 3 घंटे में जाती है। धारा की चाल क्या है?",
    options: ["0.5 किमी/घंटा", "1 किमी/घंटा", "1.5 किमी/घंटा", "2 किमी/घंटा"],
    correctAnswer: 1,
    category: "नाव और धारा",
    lang: "hi",
  },
  {
    question:
      "4 व्यक्ति 4 कुर्सियों की एक पंक्ति में कितने तरीकों से बैठ सकते हैं?",
    options: ["12", "16", "24", "32"],
    correctAnswer: 2,
    category: "क्रमचय और संचय",
    lang: "hi",
  },
  {
    question: "अगला पद क्या होगा: AZ, BY, CX, DW, ?",
    options: ["EV", "EU", "FV", "EW"],
    correctAnswer: 0,
    category: "वर्णमाला श्रृंखला",
    lang: "hi",
  },
  {
    question:
      "₹1500 के सामान पर 20% की छूट दी जाती है। विक्रय मूल्य क्या होगा?",
    options: ["₹1100", "₹1200", "₹1250", "₹1300"],
    correctAnswer: 1,
    category: "लाभ और हानि",
    lang: "hi",
  },
  {
    question: "यदि आज सोमवार है, तो 100 दिन बाद कौन सा दिन होगा?",
    options: ["सोमवार", "मंगलवार", "बुधवार", "गुरुवार"],
    correctAnswer: 2,
    category: "कैलेंडर",
    lang: "hi",
  },
  {
    question: "दो पासे फेंके जाते हैं। योग 8 आने की प्रायिकता क्या है?",
    options: ["4/36", "5/36", "6/36", "7/36"],
    correctAnswer: 1,
    category: "प्रायिकता",
    lang: "hi",
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, { dbName: "brainbench" });
    console.log("MongoDB connected");

    await Question.deleteMany({ lang: "hi" });
    console.log("Old Hindi questions deleted");

    await Question.insertMany(questions);
    console.log("25 Hindi questions inserted successfully!");

    process.exit(0);
  } catch (err) {
    console.error("Error:", err.message);
    process.exit(1);
  }
};

seedDB();
