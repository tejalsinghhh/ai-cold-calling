// src/utils/intentDetector.js

const detectIntent = (text) => {
  text = text.toLowerCase();

  if (text.includes("interested"))
    return "interested";

  if (text.includes("price"))
    return "pricing_query";

  if (text.includes("not"))
    return "not_interested";

  return "neutral";
};

module.exports = detectIntent;
