function scoreLead(intent, sentiment) {

    if (intent === "INTERESTED" && sentiment === "POSITIVE")
        return "HOT";

    if (intent === "INTERESTED")
        return "WARM";

    return "COLD";

}

module.exports = scoreLead;