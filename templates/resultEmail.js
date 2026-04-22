const resultEmailTemplate = ({
  candidateName,
  score,
  total,
  percentage,
  passed,
  tabSwitches,
}) => ({
  subject: passed
    ? `Congratulations ${candidateName}! You've cleared the Brain-Bench Test 🎉`
    : `Brain-Bench Assessment: Your Result is Here`,

  text: `Hi ${candidateName}, your Brain-Bench result is ready. Score: ${score}/${total}. Status: ${passed ? "PASSED" : "FAILED"}.`,

  html: `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Playfair+Display:wght@600&display=swap" rel="stylesheet">

<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: #f4f4f0;
    font-family: 'DM Sans', sans-serif;
    -webkit-font-smoothing: antialiased;
    width: 100% !important;
    min-width: 100%;
  }

  .wrapper {
    width: 100%;
    padding: 24px 16px;
  }

  .container {
    max-width: 580px;
    width: 100%;
    margin: 0 auto;
    background: #ffffff;
    border-radius: 16px;
    overflow: hidden;
    border: 1px solid #e8e8e2;
  }

  /* HEADER */
  .header {
    padding: 28px 16px 22px;
    text-align: center;
    border-bottom: 1px solid #f0f0ea;
  }

  .logo img {
    width: 110px;
    max-width: 100%;
    height: auto;
    display: inline-block;
  }

  /* BODY */
  .body {
    padding: 24px 16px;
    text-align: center;
  }

  .title {
    font-family: 'DM Sans', sans-serif;
    font-size: 22px;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 12px;
    line-height: 1.3;
  }

  .greeting {
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    color: #555550;
    line-height: 1.75;
    margin-bottom: 24px;
  }

  .greeting strong {
    color: #1a1a1a;
    font-weight: 600;
  }

  /* Result Box */
  .result-box {
    background: #fafaf7;
    border: 1px solid #e8e8e2;
    border-radius: 12px;
    padding: 16px;
    margin-bottom: 20px;
    text-align: left;
    width: 100%;
  }

  .result-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 0;
    border-bottom: 1px solid #f0f0ea6c;
    font-size: 13px;
    gap: 8px;
  }

  .result-row:last-child {
    border-bottom: none;
  }

  .result-label {
    font-family: 'DM Sans', sans-serif;
    color: #888882;
    font-weight: 500;
    letter-spacing: 0.02em;
    white-space: nowrap;
  }

  .result-value {
    font-family: 'DM Sans', sans-serif;
    color: #1a1a1a;
    font-weight: 600;
    text-align: right;
  }

  .status-pill {
    display: inline-block;
    padding: 3px 10px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.04em;
    background: ${passed ? "#e8f5e9" : "#fff3e0"};
    color: ${passed ? "#2e7d32" : "#e65100"};
    white-space: nowrap;
  }

  /* Motivational Block */
  .motivational {
    background: #fffbf0;
    border: 1px solid #ffe0b2;
    border-radius: 12px;
    padding: 16px;
    margin-bottom: 20px;
    text-align: left;
  }

  .motivational-icon {
    font-size: 20px;
    margin-bottom: 8px;
    display: block;
  }

  .motivational p {
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    color: #6d4c1f;
    line-height: 1.75;
  }

  .motivational p strong {
    font-weight: 600;
  }

  /* Button */
  .btn-wrap {
    text-align: center;
    margin-bottom: 8px;
  }

  .btn {
    display: inline-block;
    background: #FFA717;
    color: #1a1a1a !important;
    padding: 13px 28px;
    border-radius: 50px;
    text-decoration: none;
    font-family: 'DM Sans', sans-serif;
    font-weight: 600;
    font-size: 13px;
    letter-spacing: 0.03em;
  }

  /* Footer */
  .footer {
    padding: 16px 16px 22px;
    text-align: center;
    font-family: 'DM Sans', sans-serif;
    font-size: 11px;
    color: #aaaaaa;
    border-top: 1px solid #f0f0ea;
    line-height: 1.8;
  }

  /* Tablet & Desktop Overrides */
  @media only screen and (min-width: 480px) {
    .wrapper        { padding: 32px 16px; }
    .header         { padding: 32px 24px 26px; }
    .body           { padding: 32px 24px; }
    .title          { font-size: 24px; }
    .greeting       { font-size: 15px; margin-bottom: 28px; }
    .result-box     { padding: 20px; border-radius: 14px; margin-bottom: 24px; }
    .result-row     { font-size: 14px; padding: 9px 0; }
    .status-pill    { font-size: 12px; padding: 3px 12px; }
    .motivational   { padding: 18px 20px; border-radius: 14px; margin-bottom: 24px; }
    .motivational p { font-size: 13.5px; }
    .btn            { padding: 14px 36px; font-size: 14px; }
    .footer         { padding: 18px 24px 24px; font-size: 12px; }
  }

  @media only screen and (min-width: 600px) {
    .wrapper      { padding: 40px 16px; }
    .header       { padding: 36px 40px 28px; }
    .body         { padding: 36px 40px; }
    .title        { font-size: 26px; }
    .container    { border-radius: 20px; }
    .result-box   { padding: 24px 28px; margin-bottom: 28px; }
    .motivational { padding: 20px 24px; margin-bottom: 28px; }
    .footer       { padding: 20px 40px 28px; }
  }
</style>
</head>

<body>
<div class="wrapper">
<div class="container">

  <!-- HEADER -->
  <div class="header">
    <div class="logo">
      <img src="https://brain-bench-main.vercel.app/black-theme-logo.svg" alt="BrainBench Logo" />
    </div>
  </div>

  <!-- BODY -->
  <div class="body">

    <h1 class="title">
      ${passed ? "You've Cleared It! 🎉" : "Your Result is Ready"}
    </h1>

    <p class="greeting">
      Hi <strong>${candidateName}</strong>,<br/>
      ${
        passed
          ? "You have successfully passed the Brain-Bench assessment. Your effort clearly shows — well done!"
          : `You've completed the assessment. Today gave you something valuable — a clear, honest picture of where you stand right now. And that awareness is exactly where every great comeback begins.`
      }
    </p>

    <!-- RESULT BOX -->
    <div class="result-box">
      <div class="result-row">
        <span class="result-label">Score</span>
        <span class="result-value">${score} / ${total}</span>
      </div>
      <div class="result-row">
        <span class="result-label">Percentage</span>
        <span class="result-value">${percentage}%</span>
      </div>
      <div class="result-row">
        <span class="result-label">Status</span>
        <span class="result-value">
          <span class="status-pill">${passed ? "Qualified" : "Under Cutoff"}</span>
        </span>
      </div>
      <div class="result-row">
        <span class="result-label">Integrity Flags</span>
        <span class="result-value">${tabSwitches ?? 0}</span>
      </div>
    </div>

    <!-- MOTIVATIONAL BLOCK (only for failed) -->
    ${
      !passed
        ? `<div class="motivational">
        <span class="motivational-icon">💡</span>
        <p>
          Whatever you've invested in this journey — put it back into <strong>yourself.</strong>
          A book, a course, consistent effort — and in just 3 months, BrainBench will invite you again,
          completely <strong>free of charge.</strong> We genuinely want to see you grow, and that door will always stay open for you.
          Keep pushing. 🙌
        </p>
      </div>`
        : ""
    }

    <!-- BUTTON -->
    <div class="btn-wrap">
      <a href="https://brainbench.in/dashboard" class="btn">View Full Analysis</a>
    </div>

  </div>

  <!-- FOOTER -->
  <div class="footer">
    © 2026 BrainBench • Haryana<br/>
    This is an automated email. Please do not reply.
  </div>

</div>
</div>
</body>
</html>`,
});

module.exports = resultEmailTemplate;
