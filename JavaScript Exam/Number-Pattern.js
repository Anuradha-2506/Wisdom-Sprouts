// Practical 4: Number Pattern Challenge

let n = Number(prompt("Enter the number of rows:"));

if (!Number.isInteger(n) || n <= 0) {
    console.log("Please enter a positive whole number.");
} else {
    console.log("Forward Pattern:");

    // Forward pattern
    for (let i = 1; i <= n; i++) {
        let row = "";

        for (let j = 1; j <= i; j++) {
            row = row + j;
        }

        console.log(row);
    }

    console.log("Reverse Pattern:");

    // Reverse pattern
    for (let i = n; i >= 1; i--) {
        let row = "";

        for (let j = 1; j <= i; j++) {
            row = row + j;
        }

        console.log(row);
    }
}