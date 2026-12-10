// Practical 6: Word Analyzer

let sentence = prompt("Enter a sentence:");

if (sentence === null) {
    console.log("Sentence input was cancelled.");
} else {
    let charactersWithoutSpaces = 0;
    let vowels = 0;
    let consonants = 0;
    let spaces = 0;

    // Count characters, vowels, consonants and spaces
    for (let i = 0; i < sentence.length; i++) {
        let ch = sentence[i];

        if (ch === " ") {
            spaces++;
        } else {
            charactersWithoutSpaces++;

            // Count English alphabet letters only
            if ((ch >= "A" && ch <= "Z") || (ch >= "a" && ch <= "z")) {
                if (
                    ch === "a" || ch === "e" || ch === "i" ||
                    ch === "o" || ch === "u" ||
                    ch === "A" || ch === "E" || ch === "I" ||
                    ch === "O" || ch === "U"
                ) {
                    vowels++;
                } else {
                    consonants++;
                }
            }
        }
    }

    // Print sentence in reverse order
    let reversedSentence = "";

    for (let i = sentence.length - 1; i >= 0; i--) {
        reversedSentence = reversedSentence + sentence[i];
    }

    // Find the longest word manually
    let longestWord = "";
    let currentWord = "";

    for (let i = 0; i <= sentence.length; i++) {
        if (i < sentence.length && sentence[i] !== " ") {
            currentWord = currentWord + sentence[i];
        } else {
            if (currentWord.length > longestWord.length) {
                longestWord = currentWord;
            }
            currentWord = "";
        }
    }

    console.log("Characters (excluding spaces): " + charactersWithoutSpaces);
    console.log("Number of vowels: " + vowels);
    console.log("Number of consonants: " + consonants);
    console.log("Number of spaces: " + spaces);
    console.log("Sentence in reverse: " + reversedSentence);
    console.log("Longest word: " + longestWord);
}