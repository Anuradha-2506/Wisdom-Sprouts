// Practical 2: Number Classification System

let number = Number(prompt("Enter a number:"));

if (Number.isNaN(number)) {
    console.log("Please enter a valid number.");
} else {
    // Positive, negative or zero
    if (number > 0) {
        console.log("The number is positive.");
    } else if (number < 0) {
        console.log("The number is negative.");
    } else {
        console.log("The number is zero.");
    }

    // Even or odd (zero is even)
    if (number % 2 === 0) {
        console.log("The number is even.");
    } else {
        console.log("The number is odd.");
    }

    // Divisibility by 3 and 5
    if (number % 3 === 0 && number % 5 === 0) {
        console.log("The number is divisible by both 3 and 5.");
    } else if (number % 3 === 0) {
        console.log("The number is divisible by 3.");
    } else if (number % 5 === 0) {
        console.log("The number is divisible by 5.");
    } else {
        console.log("The number is not divisible by 3 or 5.");
    }

    // Number of digits: ignore the minus sign
    let absoluteNumber = Math.floor(Math.abs(number));
    if (absoluteNumber >= 10 && absoluteNumber <= 99) {
        console.log("It is a two-digit number.");
    } else if (absoluteNumber >= 100 && absoluteNumber <= 999) {
        console.log("It is a three-digit number.");
    } else {
        console.log("It is another number.");
    }
}