const generateSummary = (
  transcript,
  intent
) => {
  return `Customer intent is ${intent}. Response: ${transcript}`;
};

export default generateSummary;