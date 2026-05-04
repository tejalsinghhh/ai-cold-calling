function detectIntent(text) {

    if (text.includes("interested"))
        return "INTERESTED";

    if (text.includes("not"))
        return "NOT_INTERESTED";

    return "UNKNOWN";

}

module.exports = detectIntent;