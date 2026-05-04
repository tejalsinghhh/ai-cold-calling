function analyzeSentiment(text) {

    if (text.includes("interested"))
        return "POSITIVE";

    if (text.includes("angry"))
        return "NEGATIVE";

    return "NEUTRAL";

}

module.exports = analyzeSentiment;