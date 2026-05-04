export function detectIntent(text) {
  const t = text.toLowerCase();

  if (t.includes("price") || t.includes("cost")) return "pricing_query";
  if (t.includes("not interested")) return "rejection";
  if (t.includes("call later")) return "callback_request";

  return "general_interest";
}

export function detectSentiment(text) {

  if (text.includes("yes") || text.includes("interested"))
    return "positive";

  if (text.includes("not") || text.includes("no"))
    return "negative";

  return "neutral";
}

export function leadScore(intent, sentiment) {

  let score = 50;

  if (intent === "pricing_query") score += 30;
  if (intent === "general_interest") score += 20;

  if (sentiment === "positive") score += 20;
  if (sentiment === "negative") score -= 20;

  return score;
}