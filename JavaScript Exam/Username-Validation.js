// Practical 5: Username Validation System

let username = prompt("Enter your username:");
let isValid = true;

if (username === null) {
    console.log("Username input was cancelled.");
} else {
    // Condition 1: At least 5 characters
    if (username.length < 5) {
        console.log("Invalid: Username must contain at least 5 characters.");
        isValid = false;
    }

    let hasSpace = false;
    let hasNumber = false;

    // Check every character without using regular expressions
    for (let i = 0; i < username.length; i++) {
        let ch = username[i];

        if (ch === " ") {
            hasSpace = true;
        }

        if (ch >= "0" && ch <= "9") {
            hasNumber = true;
        }
    }

    // Condition 2: No spaces
    if (hasSpace) {
        console.log("Invalid: Username must not contain spaces.");
        isValid = false;
    }

    // Condition 3: First character must be an alphabet
    let first = username[0];
    let startsWithAlphabet =
        (first >= "A" && first <= "Z") ||
        (first >= "a" && first <= "z");

    if (!startsWithAlphabet) {
        console.log("Invalid: Username must start with an alphabet.");
        isValid = false;
    }

    // Condition 4: At least one number
    if (!hasNumber) {
        console.log("Invalid: Username must contain at least one number.");
        isValid = false;
    }

    // Condition 5: Last character must not be a number
    let last = username[username.length - 1];

    if (last >= "0" && last <= "9") {
        console.log("Invalid: Username must not end with a number.");
        isValid = false;
    }

    if (isValid) {
        console.log("Valid Username!");
    } else {
        console.log("Username is invalid.");
    }
}