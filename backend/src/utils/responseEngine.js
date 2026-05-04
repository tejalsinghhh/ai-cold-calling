const responses = {
  greeting: [
    "Hello! Thank you for taking my call. I am reaching out about an exciting opportunity.",
    "Hi there! I hope I am not disturbing you. I have something great to share with you today.",
  ],
  interest: [
    "That is wonderful to hear! Let me walk you through the details.",
    "Great! I am glad you are interested. Here is what we can offer you.",
  ],
  objection_price: [
    "I completely understand your concern. We actually have flexible payment plans to suit your budget.",
    "That is a fair point. Let me tell you about our special offers that might work for you.",
  ],
  objection_time: [
    "I respect your time. This will only take two more minutes and I promise it will be worth it.",
    "Absolutely, I will be very brief. Just two quick points and you can decide.",
  ],
  not_interested: [
    "I completely understand. May I ask what your main concern is so I can address it?",
    "No problem at all. Is there anything specific that made you feel that way?",
  ],
  callback: [
    "Of course! When would be a good time to call you back?",
    "Sure, I can call you back. What time works best for you?",
  ],
  positive: [
    "I am glad to hear that! Let me give you more details.",
    "Excellent! You are going to love what we have for you.",
  ],
  negative: [
    "I understand your hesitation. Let me address your concerns.",
    "I hear you. Many of our customers felt the same way at first.",
  ],
  question: [
    "Great question! Let me explain that clearly for you.",
    "I am happy you asked that. Here is everything you need to know.",
  ],
  closing: [
    "Based on our conversation, I think this is a great fit for you. Shall we proceed?",
    "I believe this solution perfectly matches your needs. Would you like to get started?",
  ],
  default: [
    "I understand. Could you tell me a little more about your requirements?",
    "Thank you for sharing that. Let me see how we can best help you.",
    "I appreciate your time. Let me find the best solution for you.",
  ],
};

const getRandomResponse = (category) => {
  const list = responses[category] || responses.default;
  return list[Math.floor(Math.random() * list.length)];
};

export const generateResponse = (intent, sentiment) => {
  // Priority: intent first, then sentiment
  if (intent) {
    const intentLower = intent.toLowerCase();
    if (intentLower.includes("greet")) return getRandomResponse("greeting");
    if (intentLower.includes("interest")) return getRandomResponse("interest");
    if (intentLower.includes("price") || intentLower.includes("cost")) return getRandomResponse("objection_price");
    if (intentLower.includes("time") || intentLower.includes("busy")) return getRandomResponse("objection_time");
    if (intentLower.includes("not_interest") || intentLower.includes("reject")) return getRandomResponse("not_interested");
    if (intentLower.includes("callback") || intentLower.includes("later")) return getRandomResponse("callback");
    if (intentLower.includes("question") || intentLower.includes("query")) return getRandomResponse("question");
    if (intentLower.includes("clos") || intentLower.includes("deal")) return getRandomResponse("closing");
  }

  // Fallback to sentiment
  if (sentiment) {
    const s = sentiment.toLowerCase();
    if (s === "positive") return getRandomResponse("positive");
    if (s === "negative") return getRandomResponse("negative");
    if (s === "objection") return getRandomResponse("not_interested");
  }

  return getRandomResponse("default");
};