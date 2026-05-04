// src/utils/leadScorer.js

const calculateLeadScore = (
  intent,
  sentiment
) => {
  let score = 0;

  if (intent === "interested")
    score += 50;

  if (sentiment === "positive")
    score += 30;

  if (intent === "not_interested")
    score -= 20;

  return score;
};

module.exports =
  calculateLeadScore;