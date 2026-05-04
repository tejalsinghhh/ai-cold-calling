// src/utils/sentimentAnalyzer.js

const detectSentiment = (text) => {
  text = text.toLowerCase();

  if (
    text.includes("good") ||
    text.includes("great") ||
    text.includes("yes")
  )
    return "positive";

  if (
    text.includes("bad") ||
    text.includes("no")
  )
    return "negative";

  return "neutral";
};

module.exports = detectSentiment;