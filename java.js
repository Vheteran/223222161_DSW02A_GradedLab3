document.getElementById("Execute").addEventListener("click", function() {
    // Get sentence from input
    let sentence = document.getElementById("sentence").value;

    // Remove special characters (keep letters, numbers, spaces)
    let cleanSentence = sentence.replace(/[^a-zA-Z0-9\s]/g, "");

    // Split into words by spaces
    let words = cleanSentence.trim().split(/\s+/);

    // Count words
    let wordCount = words.length;

    // Display word count in the #Words box
    document.getElementById("words-count").value = wordCount;

    // Display words underlined
    let display = words.map(word => `<u>${word}</u>`).join(" ");
    document.getElementById("words").innerHTML = display;
});