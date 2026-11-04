export function detectIntent(text = "") {
  const t = text.toLowerCase();

  if (t.includes("not interested")) return "rejection";
  if (t.includes("price") || t.includes("cost")) return "pricing_query";
  if (t.includes("call later") || t.includes("call back")) return "callback_request";

  return "general_interest";
}

export function detectSentiment(text = "") {
  const t = text.toLowerCase();

  if (t.includes("not interested")) return "negative";
  if (/\b(yes|interested|sure|great)\b/.test(t)) return "positive";
  if (/\b(no|not|never)\b/.test(t)) return "negative";

  return "neutral";
}

export function leadScore(intent, sentiment) {
  let score = 50;

  if (intent === "pricing_query") score += 30;
  if (intent === "general_interest") score += 20;
  if (intent === "rejection") score -= 30;

  if (sentiment === "positive") score += 20;
  if (sentiment === "negative") score -= 20;

  return Math.max(0, Math.min(100, score));
}